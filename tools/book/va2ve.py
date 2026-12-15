# "and" is "ve", never "va", in everyday Hebrew: ואני va-ani -> וְאֲנִי ve-ani, וחצי va-chetsi -> וְחֵצִי ve-chetsi.
# Only the "and" ו: a ו with patach/qamats before a chataf letter, plus the words חצי / רבע after it.
# Real words (וַעַד, וַאלְלָה, וַוּאלָה, וָתִיק, וָו) are left alone.
import re,sys
MK='[֑-ׇ]'
HE=re.compile('(?<![א-ת֑-ׇ])ו([ַָ])(?=([א-ת])([ּׁׂ]*)([ֱֲֳ]))')
HE2=re.compile('(?<![א-ת֑-ׇ])ו[ַָ](?=(חֵצִי|רֶבַע)(?![א-ת֑-ׇ]))')
TR=re.compile(r"(?<![A-Za-z'’])([Vv])a(?=('ani|'anachnu|'eser|'asara|'atsaltsel|'ashane|chetsi|chamisha|chamishim|chamesh|chaverot|chanut|reva)(?![A-Za-z]))")
def fix_text(s):
    n=0
    s,k=HE.subn('וְ',s);n+=k
    s,k=HE2.subn('וְ',s);n+=k
    s,k=TR.subn(lambda m:m.group(1)+'e',s);n+=k
    return s,n
if __name__=='__main__':
    for f in sys.argv[1:]:
        t=open(f).read();t2,k=fix_text(t)
        if t2!=t: open(f,'w').write(t2)
        print(f,k)
