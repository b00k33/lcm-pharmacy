# Trims the Mondo disease ontology (CC BY 4.0) to the human condition names LCM searches.
# usage: perl dx-build.pl mondo-simple.obo out.json
use strict; use warnings; use JSON::PP;
my ($in, $out) = @ARGV; die "usage\n" unless $in && $out;
open my $fh, '<:encoding(UTF-8)', $in or die "open: $!";
my (%T, $ver);
local $/ = "\n\n";
while (my $blk = <$fh>) {
  $ver = $1 if !$ver && $blk =~ /^data-version: (\S+)/m;
  next unless $blk =~ /^\[Term\]/;
  my ($id) = $blk =~ /^id: (MONDO:\d+)/m or next;
  next if $blk =~ /^is_obsolete: true/m;
  my ($name) = $blk =~ /^name: (.*)$/m;
  my %s = map { $_ => 1 } $blk =~ /^subset: (\S+)/mg;
  my @syn; while ($blk =~ /^synonym: "((?:[^"\\]|\\.)*)" EXACT((?: [A-Z_]+)*) \[/mg) { push @syn, [$1, $2 // ''] }
  $T{$id} = { name => $name // '', s => \%s, p => [ $blk =~ /^is_a: (MONDO:\d+)/mg ], syn => \@syn,
    icd => ($blk =~ /^xref: ICD1[01]/m || $blk =~ /^xref: icd11\./m) ? 1 : 0,
    icd10 => ($blk =~ /^xref: ICD10/m) ? 1 : 0,
    clin => ($blk =~ /^xref: (?:MESH|SCTID):/m) ? 1 : 0 };
}
my %kids; for my $i (keys %T) { push @{ $kids{$_} }, $i for @{ $T{$i}{p} } }
sub desc { my ($r) = @_; my %seen; my @q = ($r); while (@q) { my $x = shift @q; for (@{ $kids{$x} || [] }) { next if $seen{$_}++; push @q, $_ } } return \%seen }
my $human = desc('MONDO:0700096'); my $injury = desc('MONDO:0021178'); my $animal = desc('MONDO:0005583');
my %want = map { $_ => 1 } grep { !$animal->{$_} } (keys %$human, keys %$injury);

sub rare { my $s = shift; return $s->{rare} || $s->{gard_rare} || $s->{orphanet_rare} || $s->{nord_rare} }
# names that are genetic subtypes, pathology fine print or not something a patient reports
sub noise {
  my $n = shift;
  return 1 if length($n) > 52 || length($n) < 3;
  return 1 if $n =~ /,/;
  return 1 if $n =~ /\b(autosomal|x-linked|y-linked|recessive|susceptibility|due to|caused by|associated with|with or without|secondary to|arising in|deletion|duplication|microdeletion|microduplication|trisomy|monosomy|translocation|chromosome|mosaic|variant of|subtype)\b/i;
  return 1 if $n =~ /-(related|associated|deficient|positive|negative|mutated|rearranged)\b/i;
  return 1 if $n =~ /\b(susceptibility to|congenital .* type)\b/i;
  return 1 if $n =~ /(?<![Tt]ype )\b\d+[A-Za-z]?$/ && $n !~ /(COVID-19|diabetes)/;
  return 1 if $n =~ /\b[A-Z]{2,}[0-9]+[A-Z0-9]*\b/ && $n !~ /\b(COVID|HIV|HPV|HLA|B12)\b/;
  return 0;
}
# the app writes Australian English
sub au {
  my $n = shift;
  $n =~ s/\banemia/anaemia/g; $n =~ s/\bAnemia/Anaemia/g; $n =~ s/anemic\b/anaemic/g;
  $n =~ s/leukemi/leukaemi/g; $n =~ s/edema/oedema/g; $n =~ s/\boooedema/oedema/g; $n =~ s/ooedema/oedema/g;
  $n =~ s/hemorrh/haemorrh/g; $n =~ s/\bhemat/haemat/g; $n =~ s/\bhemangi/haemangi/g; $n =~ s/\bhemo/haemo/g; $n =~ s/\bhemi(?=chrom)/haemi/g;
  $n =~ s/esophag/oesophag/g; $n =~ s/ooesophag/oesophag/g; $n =~ s/\bestrogen/oestrogen/g;
  $n =~ s/rrhea\b/rrhoea/g; $n =~ s/\bceliac disease/coeliac disease/g;
  $n =~ s/tumor/tumour/g; $n =~ s/ischemi/ischaemi/g; $n =~ s/gynecolog/gynaecolog/g; $n =~ s/orthoped/orthopaed/g; $n =~ s/pediatric/paediatric/g;
  $n =~ s/apnea/apnoea/g; $n =~ s/dyspnea/dyspnoea/g; $n =~ s/behavior/behaviour/g; $n =~ s/\bfecal/faecal/g; $n =~ s/anesthe/anaesthe/g;
  $n =~ s/glycemi/glycaemi/g; $n =~ s/uremi/uraemi/g; $n =~ s/lipidemi/lipidaemi/g; $n =~ s/cholesterolemi/cholesterolaemi/g; $n =~ s/septicemi/septicaemi/g; $n =~ s/toxemi/toxaemi/g; $n =~ s/thalassemi/thalassaemi/g; $n =~ s/prolactinemi/prolactinaemi/g; $n =~ s/kalemi/kalaemi/g; $n =~ s/natremi/natraemi/g; $n =~ s/calcemi/calcaemi/g;
  return $n;
}
sub key { my $n = lc shift; $n =~ s/[^a-z0-9]+/ /g; $n =~ s/^ | $//g; return $n }

my (%seen, @rows, %why);
for my $i (sort { length($T{$a}{name}) <=> length($T{$b}{name}) || $a cmp $b } keys %want) {
  my $t = $T{$i}; my $s = $t->{s};
  next if $s->{metaclass} || $s->{not_a_disease} || $s->{n_of_one} || $s->{obsoletion_candidate};
  my $keep = $t->{icd10} || (!rare($s) && ($t->{clin} || $t->{icd}));
  next unless $keep;
  next if noise($t->{name});
  my $name = au($t->{name}); my $k = key($name); next if $seen{$k}++;
  my %have = ($k => 1); my @alt;
  for my $e (sort { ($b->[1] =~ /ABBREVIATION/ ? 1 : 0) <=> ($a->[1] =~ /ABBREVIATION/ ? 1 : 0) || length($a->[0]) <=> length($b->[0]) || $a->[0] cmp $b->[0] } @{ $t->{syn} }) {
    my ($y, $kind) = @$e;
    next if $kind =~ /DEPRECATED|GENERATED|AMBIGUOUS/;
    $y =~ s/\\(.)/$1/g;
    if ($kind =~ /ABBREVIATION/) { next unless $y =~ /^[A-Za-z0-9\-]{2,8}$/ } else { next if noise($y) || length($y) > 40 || $y =~ /[\[\]\(\);|]/ }
    $y = au($y); my $yk = key($y); next if !length($yk) || $have{$yk}++;
    # a synonym that only reorders or pads the name adds nothing to a word search
    my %w = map { $_ => 1 } split / /, $k; next if $kind !~ /ABBREVIATION/ && !grep { !$w{$_} && !/^(disease|disorder|of|the)$/ } split / /, $yk;
    push @alt, $y; last if @alt >= 4;
  }
  push @rows, [ $name, @alt ];
}
@rows = sort { lc($a->[0]) cmp lc($b->[0]) } @rows;
open my $o, '>:raw', $out or die "write: $!";
my $js = JSON::PP->new->utf8->canonical;
print $o '{"credit":"Disease names from the Mondo Disease Ontology (', ($ver // 'mondo'), '), https://mondo.monarchinitiative.org, CC BY 4.0, trimmed and respelled for LCM",', "\n", '"n":[', "\n";
print $o join(",\n", map { my @r = @$_; my $l = shift @r; $js->allow_nonref->encode(@r ? "$l|" . join(';', @r) : $l) } @rows), "\n]}\n";
close $o;
print scalar(@rows), " names\n";
