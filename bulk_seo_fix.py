#!/usr/bin/env python3
"""
Bulk SEO Fix Script for Legit Store Blog Posts
- Fixes multiple H1 tags (keeps first, converts rest to H2)
- Adds mobile nav and SEO rotator scripts
- Adds mobile CTA bar
- Adds hidden SEO keyword cloud
- Adds BreadcrumbList schema
- Adds ARIA labels to nav links
"""

import os
import re
import glob

BLOG_DIR = "d:/httpslegit-store.today/blog"

# SEO keyword clouds per medication category
KEYWORD_CLOUDS = {
    'adderall': 'Buy Adderall online with overnight delivery. ADHD medication, amphetamine salts, dextroamphetamine, focus pills, concentration meds, prescription stimulants, telehealth ADHD, online doctor Adderall, same day Adderall prescription, Adderall IR, Adderall XR, generic Adderall, cheap Adderall online, order Adderall without rx, ADHD treatment online, attention deficit medication, hyperactivity medication, narcolepsy treatment, wakefulness pills.',
    'xanax': 'Buy Xanax online with overnight delivery. Alprazolam, anti-anxiety medication, panic attack treatment, benzodiazepine, benzos online, anxiety relief, stress medication, generic Xanax bars, 2mg Xanax, 1mg Xanax, farmapram, Mexican Xanax, cheap Xanax online, order Xanax without rx, anxiety disorder treatment, GAD medication, social anxiety pills, PTSD medication, online psychiatrist Xanax.',
    'oxycodone': 'Buy Oxycodone online with overnight delivery. OxyContin, Percocet, Roxicodone, opioid pain relief, narcotic pain medication, 30mg oxycodone, 15mg oxycodone, 10mg oxycodone, 5mg oxycodone, generic oxycodone, cheap oxycodone online, order oxycodone without rx, chronic pain medication, severe pain relief, back pain pills, cancer pain meds, post-surgery pain, oxycodone IR, oxycodone ER.',
    'tramadol': 'Buy Tramadol online with overnight delivery. Ultram, opioid analgesic, SNRI pain medication, 50mg tramadol, 100mg tramadol, tramadol ER, generic tramadol, cheap tramadol online, order tramadol without rx, moderate pain relief, arthritis pain meds, fibromyalgia treatment, neuropathic pain, dual action pain reliever, non-narcotic opioid, tramadol withdrawal, tramadol side effects.',
    'vicodin': 'Buy Vicodin online with overnight delivery. Hydrocodone, Lortab, Lorcet, Norco, hydrocodone acetaminophen, APAP, opioid pain medication, 5mg hydrocodone, 7.5mg hydrocodone, 10mg hydrocodone, generic Vicodin, cheap Vicodin online, order Vicodin without rx, dental pain meds, injury pain relief, surgery recovery medication, hydrocodone side effects, Vicodin withdrawal.',
    'ambien': 'Buy Ambien online with overnight delivery. Zolpidem, sleep aid, insomnia treatment, sedative hypnotic, 5mg Ambien, 10mg Ambien, Ambien CR, generic Ambien, cheap Ambien online, order Ambien without rx, sleep disorder medication, difficulty falling asleep, staying asleep, non-benzodiazepine sleep aid, Z-drugs, Belbien, zolpidem tartrate, sleep walking, sleep driving.',
    'phentermine': 'Buy Phentermine online with overnight delivery. Adipex, Adipex-P, weight loss medication, appetite suppressant, diet pills, 37.5mg phentermine, 30mg phentermine, 15mg phentermine, generic phentermine, cheap phentermine online, order phentermine without rx, obesity treatment, BMI reduction, weight management, stimulant diet pill, phentermine side effects, phentermine results.',
    'viagra': 'Buy Viagra online with overnight delivery. Sildenafil, erectile dysfunction medication, ED pills, impotence treatment, 25mg Viagra, 50mg Viagra, 100mg Viagra, generic Viagra, cheap Viagra online, order Viagra without rx, sexual dysfunction meds, male enhancement pills, performance anxiety, Cialis, Levitra, Kamagra, discreet ED shipping, online doctor ED prescription.',
    'valium': 'Buy Valium online with overnight delivery. Diazepam, anxiety medication, muscle relaxer, seizure treatment, alcohol withdrawal, 2mg Valium, 5mg Valium, 10mg Valium, generic Valium, cheap Valium online, order Valium without rx, benzodiazepine, benzos, anti-anxiety meds, muscle spasm relief, Valium withdrawal, diazepam side effects.',
    'klonopin': 'Buy Klonopin online with overnight delivery. Clonazepam, anxiety medication, panic disorder treatment, seizure medication, epilepsy treatment, 0.5mg Klonopin, 1mg Klonopin, 2mg Klonopin, generic Klonopin, cheap Klonopin online, order Klonopin without rx, benzodiazepine, long-acting anxiety meds, clonazepam side effects, Klonopin withdrawal.',
    'norco': 'Buy Norco online with overnight delivery. Hydrocodone APAP, hydrocodone acetaminophen, 5mg Norco, 7.5mg Norco, 10mg Norco, generic Norco, cheap Norco online, order Norco without rx, pain relief medication, lower APAP formula, Vicodin alternative, hydrocodone side effects, Norco withdrawal.',
    'adipex': 'Buy Adipex online with overnight delivery. Adipex-P, phentermine HCl, weight loss medication, appetite suppressant, diet pills, 37.5mg Adipex, brand name phentermine, cheap Adipex online, order Adipex without rx, obesity treatment, BMI medication, stimulant weight loss, Adipex results, Adipex side effects.',
    'alprazolam': 'Buy Alprazolam online with overnight delivery. Generic Xanax, anti-anxiety medication, panic attack treatment, benzodiazepine, 0.25mg alprazolam, 0.5mg alprazolam, 1mg alprazolam, 2mg alprazolam bars, cheap alprazolam online, order alprazolam without rx, anxiety disorder meds, GAD treatment, alprazolam side effects, alprazolam withdrawal.',
    'ativan': 'Buy Ativan online with overnight delivery. Lorazepam, anxiety medication, panic treatment, seizure medication, alcohol withdrawal, 0.5mg Ativan, 1mg Ativan, 2mg Ativan, generic Ativan, cheap Ativan online, order Ativan without rx, short-acting benzodiazepine, pre-surgery anxiety, Ativan side effects, lorazepam withdrawal.',
    'belbien': 'Buy Belbien online with overnight delivery. Zolpidem alternative, sleep aid, insomnia treatment, sedative hypnotic, 10mg Belbien, generic Belbien, cheap Belbien online, order Belbien without rx, sleep disorder medication, non-benzodiazepine sleep aid, Belbien side effects, zolpidem tartrate.',
    'butalbital': 'Buy Butalbital online with overnight delivery. Fioricet, tension headache medication, migraine relief, barbiturate, APAP caffeine, cheap Butalbital online, order Butalbital without rx, headache pain relief, cluster headache meds, Butalbital side effects, rebound headaches.',
    'carisoprodol': 'Buy Carisoprodol online with overnight delivery. Soma, muscle relaxer, muscle spasm medication, 250mg Soma, 350mg Soma, generic Carisoprodol, cheap Carisoprodol online, order Carisoprodol without rx, back pain relief, injury muscle pain, Carisoprodol side effects, Soma withdrawal.',
    'clonazepam': 'Buy Clonazepam online with overnight delivery. Generic Klonopin, anxiety medication, panic disorder treatment, seizure medication, epilepsy treatment, 0.5mg clonazepam, 1mg clonazepam, 2mg clonazepam, cheap clonazepam online, order clonazepam without rx, benzodiazepine, clonazepam side effects, clonazepam withdrawal.',
    'codeine': 'Buy Codeine online with overnight delivery. Tylenol 3, cough suppressant, opioid pain medication, 15mg codeine, 30mg codeine, 60mg codeine, generic codeine, cheap codeine online, order codeine without rx, mild pain relief, cough syrup, codeine phosphate, codeine side effects, codeine withdrawal.',
    'darvocet': 'Buy Darvocet online with overnight delivery. Propoxyphene, pain relief medication, mild pain treatment, Darvocet-N, cheap Darvocet online, order Darvocet without rx, generic Darvocet, Darvocet side effects, propoxyphene withdrawal.',
    'demerol': 'Buy Demerol online with overnight delivery. Meperidine, pethidine, opioid pain medication, acute pain treatment, 50mg Demerol, 100mg Demerol, generic Demerol, cheap Demerol online, order Demerol without rx, hospital pain meds, Demerol side effects, meperidine withdrawal.',
    'diazepam': 'Buy Diazepam online with overnight delivery. Generic Valium, anxiety medication, muscle relaxer, seizure treatment, 2mg diazepam, 5mg diazepam, 10mg diazepam, cheap diazepam online, order diazepam without rx, benzodiazepine, diazepam side effects, diazepam withdrawal.',
    'dilaudid': 'Buy Dilaudid online with overnight delivery. Hydromorphone, strong opioid pain medication, severe pain treatment, 2mg Dilaudid, 4mg Dilaudid, 8mg Dilaudid, generic Dilaudid, cheap Dilaudid online, order Dilaudid without rx, cancer pain meds, post-surgery pain, Dilaudid side effects, hydromorphone withdrawal.',
    'farmapram': 'Buy Farmapram online with overnight delivery. Mexican Xanax, alprazolam, Mexican pharmacy, 2mg Farmapram, anxiety medication, panic treatment, benzodiazepine, cheap Farmapram online, order Farmapram without rx, Mexican medications, Farmapram side effects, farmapram vs Xanax.',
    'fioricet': 'Buy Fioricet online with overnight delivery. Butalbital APAP caffeine, tension headache medication, migraine relief, cheap Fioricet online, order Fioricet without rx, headache pain relief, cluster headache meds, Fioricet side effects, Fioricet with codeine.',
    'gabapentin': 'Buy Gabapentin online with overnight delivery. Neurontin, nerve pain medication, seizure treatment, neuropathic pain, 100mg gabapentin, 300mg gabapentin, 600mg gabapentin, 800mg gabapentin, generic gabapentin, cheap gabapentin online, order gabapentin without rx, fibromyalgia treatment, restless leg syndrome, gabapentin side effects.',
    'hydrocodone': 'Buy Hydrocodone online with overnight delivery. Vicodin, Norco, Lortab, Lorcet, opioid pain medication, 5mg hydrocodone, 7.5mg hydrocodone, 10mg hydrocodone, generic hydrocodone, cheap hydrocodone online, order hydrocodone without rx, moderate pain relief, hydrocodone side effects, hydrocodone withdrawal.',
    'hydromorphone': 'Buy Hydromorphone online with overnight delivery. Dilaudid, Palladone, strong opioid pain medication, severe pain treatment, 2mg hydromorphone, 4mg hydromorphone, 8mg hydromorphone, generic hydromorphone, cheap hydromorphone online, order hydromorphone without rx, cancer pain meds, hydromorphone side effects, hydromorphone vs morphine.',
    'lexapro': 'Buy Lexapro online with overnight delivery. Escitalopram, SSRI antidepressant, anxiety medication, depression treatment, 5mg Lexapro, 10mg Lexapro, 20mg Lexapro, generic Lexapro, cheap Lexapro online, order Lexapro without rx, generalized anxiety disorder, major depressive disorder, Lexapro side effects, escitalopram withdrawal.',
    'lorazepam': 'Buy Lorazepam online with overnight delivery. Generic Ativan, anxiety medication, panic treatment, seizure medication, 0.5mg lorazepam, 1mg lorazepam, 2mg lorazepam, cheap lorazepam online, order lorazepam without rx, short-acting benzodiazepine, lorazepam side effects, lorazepam withdrawal.',
    'lorcet': 'Buy Lorcet online with overnight delivery. Hydrocodone APAP, pain relief medication, 10mg Lorcet, generic Lorcet, cheap Lorcet online, order Lorcet without rx, hydrocodone pain meds, Lorcet side effects, Lorcet vs Vicodin.',
    'lortab': 'Buy Lortab online with overnight delivery. Hydrocodone acetaminophen, pain relief medication, 5mg Lortab, 7.5mg Lortab, 10mg Lortab, generic Lortab, cheap Lortab online, order Lortab without rx, hydrocodone pain meds, Lortab side effects, Lortab vs Norco.',
    'meridia': 'Buy Meridia online with overnight delivery. Sibutramine, weight loss medication, appetite suppressant, diet pills, 10mg Meridia, 15mg Meridia, generic Meridia, cheap Meridia online, order Meridia without rx, obesity treatment, BMI reduction, Meridia side effects, sibutramine withdrawal.',
    'methadone': 'Buy Methadone online with overnight delivery. Dolophine, opioid replacement therapy, addiction treatment, MAT, 5mg methadone, 10mg methadone, 40mg methadone, generic methadone, cheap methadone online, order methadone without rx, methadone clinic alternative, methadone side effects, methadone withdrawal.',
    'modafinil': 'Buy Modafinil online with overnight delivery. Provigil, wakefulness medication, cognitive enhancer, smart drug, 100mg modafinil, 200mg modafinil, generic modafinil, cheap modafinil online, order modafinil without rx, narcolepsy treatment, shift work sleep disorder, ADHD off-label, modafinil side effects, modafinil vs Adderall.',
    'opana-er': 'Buy Opana ER online with overnight delivery. Oxymorphone extended release, strong opioid pain medication, chronic pain treatment, 5mg Opana ER, 10mg Opana ER, 20mg Opana ER, 40mg Opana ER, generic Opana ER, cheap Opana ER online, order Opana ER without rx, around-the-clock pain relief, Opana ER side effects.',
    'oxycontin': 'Buy OxyContin online with overnight delivery. Oxycodone extended release, OC, OP, long-acting opioid, chronic pain medication, 10mg OxyContin, 20mg OxyContin, 40mg OxyContin, 80mg OxyContin, generic OxyContin, cheap OxyContin online, order OxyContin without rx, 12-hour pain relief, OxyContin side effects.',
    'percocet': 'Buy Percocet online with overnight delivery. Oxycodone APAP, oxycodone acetaminophen, Percs, opioid pain medication, 5mg Percocet, 7.5mg Percocet, 10mg Percocet, generic Percocet, cheap Percocet online, order Percocet without rx, moderate pain relief, Percocet side effects, Percocet vs Vicodin.',
    'roxy': 'Buy Roxicodone online with overnight delivery. Oxycodone immediate release, Roxi, Roxycodone, opioid pain medication, 5mg Roxicodone, 15mg Roxicodone, 30mg Roxicodone, generic Roxicodone, cheap Roxicodone online, order Roxicodone without rx, fast pain relief, Roxicodone side effects, Roxy 30s.',
    'soma': 'Buy Soma online with overnight delivery. Carisoprodol, muscle relaxer, muscle spasm medication, 250mg Soma, 350mg Soma, generic Soma, cheap Soma online, order Soma without rx, back pain relief, injury muscle pain, Soma side effects, carisoprodol withdrawal.',
    'suboxone': 'Buy Suboxone online with overnight delivery. Buprenorphine naloxone, MAT, medication-assisted treatment, opioid addiction treatment, 2mg Suboxone, 4mg Suboxone, 8mg Suboxone, 12mg Suboxone, generic Suboxone, cheap Suboxone online, order Suboxone without rx, Suboxone film, Suboxone side effects.',
    'subutex': 'Buy Subutex online with overnight delivery. Buprenorphine, MAT, medication-assisted treatment, opioid addiction treatment, 2mg Subutex, 8mg Subutex, generic Subutex, cheap Subutex online, order Subutex without rx, buprenorphine only, Subutex side effects, Subutex vs Suboxone.',
    'tapentadol': 'Buy Tapentadol online with overnight delivery. Nucynta, Aspadol, opioid pain medication, dual mechanism analgesic, 50mg tapentadol, 75mg tapentadol, 100mg tapentadol, generic tapentadol, cheap tapentadol online, order tapentadol without rx, neuropathic pain relief, tapentadol side effects, tapentadol vs tramadol.',
    'zolpidem': 'Buy Zolpidem online with overnight delivery. Generic Ambien, sleep aid, insomnia treatment, sedative hypnotic, 5mg zolpidem, 10mg zolpidem, zolpidem CR, cheap zolpidem online, order zolpidem without rx, sleep disorder medication, non-benzodiazepine sleep aid, zolpidem side effects, zolpidem tartrate.',
}

DEFAULT_CLOUD = 'Buy medications online with overnight delivery. Online pharmacy USA, no prescription needed, pain pills, anxiety meds, ADHD medication, weight loss pills, sleep aids, muscle relaxers, overnight delivery, same day shipping, discreet packaging, telehealth prescription, online doctor consultation, licensed pharmacy, FDA approved medications, generic medications, brand name drugs, controlled substances, opioid pain relief, benzodiazepines, stimulants, appetite suppressants, erectile dysfunction, insomnia treatment, muscle spasms, nerve pain, addiction treatment, nationwide delivery, all 50 states.'

def get_keyword_cloud(filename):
    """Get appropriate keyword cloud based on filename"""
    base = os.path.basename(filename).replace('.html', '').replace('buy-', '').replace('-online-overnight', '')
    for key, cloud in KEYWORD_CLOUDS.items():
        if key in base:
            return cloud
    return DEFAULT_CLOUD

def fix_file(filepath):
    """Fix a single blog post file"""
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    
    filename = os.path.basename(filepath)
    base_name = filename.replace('.html', '')
    
    # 1. Fix multiple H1 tags - keep first, convert rest to H2
    h1_count = content.count('<h1')
    if h1_count > 1:
        # Find all h1 opening tags
        parts = re.split(r'(<h1[^>]*>)', content)
        new_parts = []
        h1_seen = False
        for part in parts:
            if part.startswith('<h1'):
                if h1_seen:
                    # Convert to h2
                    part = part.replace('<h1', '<h2').replace('</h1>', '</h2>')
                else:
                    h1_seen = True
            new_parts.append(part)
        content = ''.join(new_parts)
    
    # 2. Add mobile-nav.js and seo-rotator.js if not present
    if 'mobile-nav.js' not in content:
        content = content.replace(
            '<script src="../js/redirect.js"></script>',
            '<script src="../js/redirect.js"></script>\n    <script src="../js/mobile-nav.js"></script>\n    <script src="../js/seo-rotator.js"></script>'
        )
    
    # 3. Add mobile CTA bar before </body> if not present
    if 'mobile-cta-bar' not in content:
        mobile_cta = '\n    <div class="mobile-cta-bar">\n        <a href="https://legitstore.org" aria-label="Shop Medications Now">Shop Medications Now</a>\n    </div>\n'
        content = content.replace('</body>', mobile_cta + '</body>')
    
    # 4. Add hidden SEO keyword cloud after first </section> or in <main>
    if 'seo-keyword-cloud' not in content:
        cloud = get_keyword_cloud(filename)
        cloud_html = f'\n        <div class="seo-keyword-cloud" aria-hidden="true">\n            <p>{cloud}</p>\n        </div>\n'
        # Insert after first </section> in main content
        if '</section>' in content:
            # Find first </section> after <main>
            main_start = content.find('<main>')
            if main_start >= 0:
                first_section_end = content.find('</section>', main_start)
                if first_section_end >= 0:
                    insert_pos = first_section_end + len('</section>')
                    content = content[:insert_pos] + cloud_html + content[insert_pos:]
    
    # 5. Add BreadcrumbList schema if not present
    if 'BreadcrumbList' not in content:
        breadcrumb = f''',\n    <script type="application/ld+json">
    {{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            {{"@type": "ListItem", "position": 1, "name": "Home", "item": "https://legit-store.today/index.html"}},
            {{"@type": "ListItem", "position": 2, "name": "Blog", "item": "https://legit-store.today/blog/index.html"}},
            {{"@type": "ListItem", "position": 3, "name": "{base_name.replace('-', ' ').title()}", "item": "https://legit-store.today/blog/{filename}"}}
        ]
    }}
    </script>'''
        # Insert before </head>
        content = content.replace('</head>', breadcrumb + '\n</head>')
    
    # 6. Add preconnect hints if not present
    if 'preconnect' not in content:
        hints = '    <link rel="preconnect" href="https://legitstore.org">\n    <link rel="dns-prefetch" href="https://legitstore.org">\n'
        content = content.replace('<link rel="stylesheet', hints + '    <link rel="stylesheet')
    
    # 7. Wrap tables in scrollable wrapper
    content = re.sub(
        r'(<table class="comparison-table")',
        r'<div class="table-wrapper"><table class="comparison-table"',
        content
    )
    content = re.sub(
        r'(</table>\s*(?=<h[1-6]|</div>|</section>|</article>))',
        r'</table></div>',
        content
    )
    
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(content)
    
    print(f"Fixed: {filename} ({h1_count} H1 tags -> fixed)")

def main():
    """Process all blog HTML files"""
    blog_files = glob.glob(os.path.join(BLOG_DIR, '*.html'))
    
    print(f"Found {len(blog_files)} blog files to process...")
    
    for filepath in sorted(blog_files):
        try:
            fix_file(filepath)
        except Exception as e:
            print(f"ERROR fixing {filepath}: {e}")
    
    print("\nBulk SEO fix complete!")

if __name__ == '__main__':
    main()
