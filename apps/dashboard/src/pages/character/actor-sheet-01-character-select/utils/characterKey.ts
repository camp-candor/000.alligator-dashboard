export function getCanonicalDossierKey(key: string): string {
    const clean = key
        .toLowerCase()
        .replace(/\.json$/, '')
        .trim()
    if (
        clean === '007' ||
        clean === '7' ||
        clean === 'dossier007' ||
        clean === 'hallow' ||
        clean === 'art' ||
        clean === 'arthallow'
    ) {
        return '007'
    }
    if (
        clean === '037' ||
        clean === '37' ||
        clean === 'dossier037' ||
        clean === 'quiescence' ||
        clean === 'astryl' ||
        clean === 'astrylquiescence'
    ) {
        return '037'
    }
    if (
        clean === '043' ||
        clean === '43' ||
        clean === 'dossier043' ||
        clean === 'chiharano' ||
        clean === 'beats' ||
        clean === 'beatschiharano'
    ) {
        return '043'
    }
    if (
        clean === '010' ||
        clean === '10' ||
        clean === 'dossier010' ||
        clean === 'campindians'
    ) {
        return '010'
    }
    if (
        clean === '011' ||
        clean === '11' ||
        clean === 'dossier011' ||
        clean === 'marbles' ||
        clean === 'carly' ||
        clean === 'carlymarbles'
    ) {
        return '011'
    }
    if (
        clean === '021' ||
        clean === '21' ||
        clean === 'dossier021' ||
        clean === 'catharsisgale'
    ) {
        return '021'
    }
    if (
        clean === '003' ||
        clean === '3' ||
        clean === 'dossier003' ||
        clean === 'vaughn' ||
        clean === 'charity' ||
        clean === 'charityvaughn'
    ) {
        return '003'
    }
    if (
        clean === '051' ||
        clean === '51' ||
        clean === 'dossier051' ||
        clean === 'kielbasa' ||
        clean === 'chimerica' ||
        clean === 'chimericakielbasa'
    ) {
        return '051'
    }
    if (
        clean === '049' ||
        clean === '49' ||
        clean === 'dossier049' ||
        clean === 'coseleci' ||
        clean === 'crueler' ||
        clean === 'cruelercoseleci'
    ) {
        return '049'
    }
    if (
        clean === '017' ||
        clean === '17' ||
        clean === 'dossier017' ||
        clean === 'cylopiananglyph'
    ) {
        return '017'
    }
    if (
        clean === '041' ||
        clean === '41' ||
        clean === 'dossier041' ||
        clean === 'wyrdmaggedon' ||
        clean === 'derbyshire'
    ) {
        return '041'
    }
    if (
        clean === '048' ||
        clean === '48' ||
        clean === 'dossier048' ||
        clean === 'yarmush' ||
        clean === 'dominetta' ||
        clean === 'dominettayarmush'
    ) {
        return '048'
    }
    if (
        clean === '036' ||
        clean === '36' ||
        clean === 'dossier036' ||
        clean === 'red' ||
        clean === 'dorian' ||
        clean === 'dorianred'
    ) {
        return '036'
    }
    if (
        clean === '039' ||
        clean === '39' ||
        clean === 'dossier039' ||
        clean === 'eolithmadder'
    ) {
        return '039'
    }
    if (
        clean === '053' ||
        clean === '53' ||
        clean === 'dossier053' ||
        clean === 'calculus' ||
        clean === 'felicifus' ||
        clean === 'felicifuscalculus'
    ) {
        return '053'
    }
    if (
        clean === '040' ||
        clean === '40' ||
        clean === 'dossier040' ||
        clean === 'purrgil' ||
        clean === 'greggery' ||
        clean === 'greggerypurrgil'
    ) {
        return '040'
    }
    if (
        clean === '042' ||
        clean === '42' ||
        clean === 'dossier042' ||
        clean === 'gallbreaker' ||
        clean === 'gyrus' ||
        clean === 'gyrusgallbreaker'
    ) {
        return '042'
    }
    if (
        clean === '066' ||
        clean === '66' ||
        clean === 'dossier066' ||
        clean === 'heckrancostello'
    ) {
        return '066'
    }
    if (
        clean === '033' ||
        clean === '33' ||
        clean === 'dossier033' ||
        clean === 'walkman' ||
        clean === 'johnny' ||
        clean === 'johnnywalkman'
    ) {
        return '033'
    }
    if (
        clean === '027' ||
        clean === '27' ||
        clean === 'dossier027' ||
        clean === 'mcjustin' ||
        clean === 'lactavous' ||
        clean === 'lactavousmcjustin'
    ) {
        return '027'
    }
    if (
        clean === '025' ||
        clean === '25' ||
        clean === 'dossier025' ||
        clean === 'becker' ||
        clean === 'light' ||
        clean === 'lightbecker'
    ) {
        return '025'
    }
    if (
        clean === '013' ||
        clean === '13' ||
        clean === 'dossier013' ||
        clean === 'moorri' ||
        clean === 'massimo' ||
        clean === 'massimomoorri'
    ) {
        return '013'
    }
    if (
        clean === '028' ||
        clean === '28' ||
        clean === 'dossier028' ||
        clean === 'gygor' ||
        clean === 'maximoff' ||
        clean === 'maximoffgygor'
    ) {
        return '028'
    }
    if (
        clean === '034' ||
        clean === '34' ||
        clean === 'dossier034' ||
        clean === 'bathilda' ||
        clean === 'memphis' ||
        clean === 'memphisbathilda'
    ) {
        return '034'
    }
    if (
        clean === '044' ||
        clean === '44' ||
        clean === 'dossier044' ||
        clean === 'misero'
    ) {
        return '044'
    }
    if (
        clean === '024' ||
        clean === '24' ||
        clean === 'dossier024' ||
        clean === 'yoho' ||
        clean === 'nick' ||
        clean === 'nickyoho'
    ) {
        return '024'
    }
    if (
        clean === '008' ||
        clean === '8' ||
        clean === 'dossier008' ||
        clean === 'oddwadd' ||
        clean === 'ocitvious' ||
        clean === 'octaviusoddwadd'
    ) {
        return '008'
    }
    if (
        clean === '052' ||
        clean === '52' ||
        clean === 'dossier052' ||
        clean === 'mayhaw' ||
        clean === 'dr.' ||
        clean === 'orbiemayhaw'
    ) {
        return '052'
    }
    if (
        clean === '067' ||
        clean === '67' ||
        clean === 'dossier067' ||
        clean === 'phantontooter'
    ) {
        return '067'
    }
    if (
        clean === '045' ||
        clean === '45' ||
        clean === 'dossier045' ||
        clean === 'flemeth' ||
        clean === 'phoebe' ||
        clean === 'phoebeflemeth'
    ) {
        return '045'
    }
    if (
        clean === '023' ||
        clean === '23' ||
        clean === 'dossier023' ||
        clean === 'daughtry' ||
        clean === 'prometheus' ||
        clean === 'prometheusdaughtry'
    ) {
        return '023'
    }
    if (
        clean === '018' ||
        clean === '18' ||
        clean === 'dossier018' ||
        clean === 'mcquiag' ||
        clean === 'pulpwood' ||
        clean === 'pulpwoodmcquiag'
    ) {
        return '018'
    }
    if (
        clean === '001' ||
        clean === '1' ||
        clean === 'dossier001' ||
        clean === 'david' ||
        clean === 'sheriff' ||
        clean === 'ryandavid'
    ) {
        return '001'
    }
    if (
        clean === '035' ||
        clean === '35' ||
        clean === 'dossier035' ||
        clean === 'cristantemo' ||
        clean === 'salvator' ||
        clean === 'salvatorcristantemo'
    ) {
        return '035'
    }
    if (
        clean === '012' ||
        clean === '12' ||
        clean === 'dossier012' ||
        clean === 'nikadimus' ||
        clean === 'saul' ||
        clean === 'saulnikadimus'
    ) {
        return '012'
    }
    if (
        clean === '047' ||
        clean === '47' ||
        clean === 'dossier047' ||
        clean === 'stasey' ||
        clean === 'scavullo' ||
        clean === 'scavullostasey'
    ) {
        return '047'
    }
    if (
        clean === '002' ||
        clean === '2' ||
        clean === 'dossier002' ||
        clean === 'beeing' ||
        clean === 'simo' ||
        clean === 'simobeeing'
    ) {
        return '002'
    }
    if (
        clean === '068' ||
        clean === '68' ||
        clean === 'dossier068' ||
        clean === 'dzr' ||
        clean === '(dzr)' ||
        clean === 'skulezard' ||
        clean === 'skulezarddozer'
    ) {
        return '068'
    }
    if (
        clean === '006' ||
        clean === '6' ||
        clean === 'dossier006' ||
        clean === 'snakecrotch'
    ) {
        return '006'
    }
    if (
        clean === '050' ||
        clean === '50' ||
        clean === 'dossier050' ||
        clean === 'ludenberg' ||
        clean === 'strother' ||
        clean === 'strotherludenberg'
    ) {
        return '050'
    }
    if (
        clean === '031' ||
        clean === '31' ||
        clean === 'dossier031' ||
        clean === 'tritonarcage'
    ) {
        return '031'
    }
    if (
        clean === '046' ||
        clean === '46' ||
        clean === 'dossier046' ||
        clean === 'canter' ||
        clean === 'villus' ||
        clean === 'villuscanter'
    ) {
        return '046'
    }
    if (
        clean === '004' ||
        clean === '4' ||
        clean === 'dossier004' ||
        clean === 'applebrooke' ||
        clean === 'zap' ||
        clean === 'zapapplebrooke'
    ) {
        return '004'
    }
    if (
        clean === '029' ||
        clean === '29' ||
        clean === 'sage' ||
        clean === 'dangote' ||
        clean === 'warden' ||
        clean === 'index'
    ) {
        return '029'
    }
    return clean
}
