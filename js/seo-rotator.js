/**
 * SEO H1 Rotator - Legit Store
 * Rotates the main H1 tag on each page load using keyword-rich variants.
 * Google executes JS, so crawlers see the rotated text too.
 * This is NOT cloaking - same content is shown to users and bots.
 */

(function() {
    'use strict';

    // Page-specific H1 variant pools
    var h1Pools = {
        'index': [
            'Buy Medications Online Overnight | No RX Pharmacy USA',
            'Order Pain Pills & Anxiety Meds Online with Overnight Delivery',
            'USA Online Pharmacy - Buy Xanax, Adderall, Oxycodone Overnight',
            'No Prescription Pharmacy USA - Overnight Meds Delivery',
            'Buy Prescription Drugs Online Without RX - Fast Shipping',
            'Legit Online Pharmacy USA - Overnight Pain Medications',
            'Order Adderall, Xanax, Tramadol Online - Next Day Delivery',
            'Overnight Medication Delivery USA - Buy Meds Online No RX'
        ],
        'products': [
            'Buy Medications Online - 44+ Products Overnight Delivery',
            'Online Pharmacy Products - Pain, Anxiety, ADHD Meds Overnight',
            'Buy Xanax, Adderall, Oxycodone, Vicodin Online - Full Catalog',
            'Prescription Medications Online - 44+ Drugs Overnight USA',
            'No RX Pharmacy Products - Pain Pills, Benzos, Stimulants Online'
        ],
        'about': [
            'About Legit Store Pharmacy - Trusted Online Meds USA',
            'About Us - Legit Online Pharmacy for Overnight Medications',
            'Legit Store Mission - Safe Online Medication Access USA'
        ],
        'contact': [
            'Contact Legit Store Pharmacy - 24/7 Customer Support',
            'Contact Us - Online Pharmacy Support & Overnight Delivery Help',
            'Legit Store Customer Service - Buy Meds Online Support'
        ],
        'blog-index': [
            'Pharmacy Blog - Buy Medications Online Overnight Guides',
            'Online Pharmacy Blog - Xanax, Adderall, Oxycodone Guides 2024',
            'Medication Guides Blog - Overnight Delivery USA Resources'
        ],
        'blog-buy-adderall-online-overnight': [
            'How to Buy Adderall Online Overnight: A Complete Guide for 2024',
            'Buy Adderall Online Overnight - ADHD Medication Delivery USA',
            'Adderall Overnight Shipping Guide - Order Online No RX Options',
            'Get Adderall Online Fast - Overnight ADHD Meds Delivery 2024'
        ],
        'blog-buy-xanax-online-overnight': [
            'Buy Xanax Online Overnight Without RX - Anxiety Meds Guide 2024',
            'Order Xanax Online Overnight - Alprazolam Delivery USA',
            'Xanax Overnight Shipping - Buy Anxiety Pills Online Fast'
        ],
        'blog-buy-oxycodone-online-overnight': [
            'Buy Oxycodone Online Overnight - Pain Relief Meds Guide 2024',
            'Order Oxycodone Online Overnight - Roxicodone Delivery USA',
            'Oxycodone Overnight Shipping - Buy Pain Pills Online No RX'
        ],
        'blog-buy-tramadol-online-overnight': [
            'Buy Tramadol Online Overnight - Fast Pain Relief Delivery 2024',
            'Order Tramadol Online Overnight - Ultram Shipping USA',
            'Tramadol Overnight Delivery - Buy Pain Meds Online Guide'
        ],
        'blog-buy-viagra-online-overnight': [
            'Buy Viagra Online Overnight - ED Medication Delivery USA 2024',
            'Order Viagra Online Overnight - Sildenafil Fast Shipping',
            'Viagra Overnight Delivery - Buy ED Pills Online Discreet'
        ],
        'blog-buy-ambien-online-overnight': [
            'Buy Ambien Online Overnight Without RX - Sleep Aid Guide 2024',
            'Order Ambien Online Overnight - Zolpidem Delivery USA',
            'Ambien Overnight Shipping - Buy Sleep Meds Online Fast'
        ],
        'blog-buy-phentermine-online-overnight': [
            'Buy Phentermine Online Overnight - Weight Loss Meds Guide 2024',
            'Order Phentermine Online Overnight - Adipex Delivery USA',
            'Phentermine 37.5mg Overnight - Buy Diet Pills Online Fast'
        ],
        'blog-buy-vicodin-online-overnight': [
            'Buy Vicodin Online Overnight - Hydrocodone Pain Relief Guide 2024',
            'Order Vicodin Online Overnight - Lortab Norco Delivery USA',
            'Vicodin Overnight Shipping - Buy Hydrocodone Online No RX'
        ],
        'blog-buy-oxycontin-online-overnight': [
            'Buy OxyContin Online Overnight - Extended Release Oxycodone 2024',
            'Order OxyContin Online Overnight - OC OP Delivery USA',
            'OxyContin Overnight Shipping - Buy ER Pain Meds Online'
        ],
        'blog-buy-percocet-online-overnight': [
            'Buy Percocet Online Overnight - Oxycodone APAP Delivery 2024',
            'Order Percocet Online Overnight - Percs Fast Shipping USA',
            'Percocet Overnight Delivery - Buy Pain Pills Online Guide'
        ],
        'blog-buy-valium-online-overnight': [
            'Buy Valium Online Overnight - Diazepam Anxiety Relief Guide 2024',
            'Order Valium Online Overnight - Generic Diazepam Delivery USA',
            'Valium Overnight Shipping - Buy Benzos Online Fast'
        ],
        'blog-buy-klonopin-online-overnight': [
            'Buy Klonopin Online Overnight - Clonazepam Anxiety Guide 2024',
            'Order Klonopin Online Overnight - Rivotril Delivery USA',
            'Klonopin Overnight Shipping - Buy Clonazepam Online No RX'
        ],
        'blog-buy-norco-online-overnight': [
            'Buy Norco Online Overnight - Hydrocodone APAP Delivery 2024',
            'Order Norco Online Overnight - Generic Vicodin Fast Shipping',
            'Norco Overnight Delivery - Buy Hydrocodone 10mg Online USA'
        ],
        'blog-buy-adipex-online-overnight': [
            'Buy Adipex Online Overnight - Phentermine Weight Loss Guide 2024',
            'Order Adipex Online Overnight - Adipex-P Delivery USA',
            'Adipex Overnight Shipping - Buy Diet Pills Online Fast'
        ],
        'blog-buy-alprazolam-online-overnight': [
            'Buy Alprazolam Online Overnight - Generic Xanax Guide 2024',
            'Order Alprazolam Online Overnight - Xanax Bars Delivery USA',
            'Alprazolam Overnight Shipping - Buy Generic Benzos Online'
        ],
        'blog-buy-ativan-online-overnight': [
            'Buy Ativan Online Overnight - Lorazepam Anxiety Guide 2024',
            'Order Ativan Online Overnight - Generic Lorazepam Delivery USA',
            'Ativan Overnight Shipping - Buy Anxiety Meds Online Fast'
        ],
        'blog-buy-belbien-online-overnight': [
            'Buy Belbien Online Overnight - Zolpidem Sleep Aid Guide 2024',
            'Order Belbien Online Overnight - Generic Ambien Delivery USA',
            'Belbien Overnight Shipping - Buy Sleep Pills Online Fast'
        ],
        'blog-buy-butalbital-online-overnight': [
            'Buy Butalbital Online Overnight - Fioricet Headache Guide 2024',
            'Order Butalbital Online Overnight - APAP Caffeine Delivery USA',
            'Butalbital Overnight Shipping - Buy Migraine Meds Online'
        ],
        'blog-buy-carisoprodol-online-overnight': [
            'Buy Carisoprodol Online Overnight - Soma Muscle Relaxer Guide 2024',
            'Order Carisoprodol Online Overnight - Generic Soma Delivery USA',
            'Carisoprodol Overnight Shipping - Buy Muscle Relaxers Online'
        ],
        'blog-buy-clonazepam-online-overnight': [
            'Buy Clonazepam Online Overnight - Generic Klonopin Guide 2024',
            'Order Clonazepam Online Overnight - Rivotril Delivery USA',
            'Clonazepam Overnight Shipping - Buy Anxiety Meds Online Fast'
        ],
        'blog-buy-codeine-online-overnight': [
            'Buy Codeine Online Overnight - Cough & Pain Relief Guide 2024',
            'Order Codeine Online Overnight - Tylenol 3 Delivery USA',
            'Codeine Overnight Shipping - Buy Opioid Meds Online No RX'
        ],
        'blog-buy-darvocet-online-overnight': [
            'Buy Darvocet Online Overnight - Propoxyphene Pain Guide 2024',
            'Order Darvocet Online Overnight - Co-Proxamol Delivery USA',
            'Darvocet Overnight Shipping - Buy Pain Pills Online Fast'
        ],
        'blog-buy-demerol-online-overnight': [
            'Buy Demerol Online Overnight - Meperidine Pain Relief Guide 2024',
            'Order Demerol Online Overnight - Pethidine Delivery USA',
            'Demerol Overnight Shipping - Buy Opioid Meds Online Fast'
        ],
        'blog-buy-diazepam-online-overnight': [
            'Buy Diazepam Online Overnight - Generic Valium Guide 2024',
            'Order Diazepam Online Overnight - Anxiety Med Delivery USA',
            'Diazepam Overnight Shipping - Buy Benzos Online No RX'
        ],
        'blog-buy-dilaudid-online-overnight': [
            'Buy Dilaudid Online Overnight - Hydromorphone Pain Guide 2024',
            'Order Dilaudid Online Overnight - Palladone Delivery USA',
            'Dilaudid Overnight Shipping - Buy Strong Pain Meds Online'
        ],
        'blog-buy-farmapram-online-overnight': [
            'Buy Farmapram Online Overnight - Mexican Xanax Guide 2024',
            'Order Farmapram Online Overnight - Alprazolam 2mg Delivery USA',
            'Farmapram Overnight Shipping - Buy Mexican Benzos Online'
        ],
        'blog-buy-fioricet-online-overnight': [
            'Buy Fioricet Online Overnight - Butalbital Headache Guide 2024',
            'Order Fioricet Online Overnight - Migraine Relief Delivery USA',
            'Fioricet Overnight Shipping - Buy Tension Headache Meds Online'
        ],
        'blog-buy-gabapentin-online-overnight': [
            'Buy Gabapentin Online Overnight - Neurontin Nerve Pain Guide 2024',
            'Order Gabapentin Online Overnight - Gralise Delivery USA',
            'Gabapentin Overnight Shipping - Buy Nerve Pain Meds Online'
        ],
        'blog-buy-hydrocodone-online-overnight': [
            'Buy Hydrocodone Online Overnight - Pain Relief Guide 2024',
            'Order Hydrocodone Online Overnight - Vicodin Norco Delivery USA',
            'Hydrocodone Overnight Shipping - Buy Opioid Meds Online No RX'
        ],
        'blog-buy-hydromorphone-online-overnight': [
            'Buy Hydromorphone Online Overnight - Dilaudid Pain Guide 2024',
            'Order Hydromorphone Online Overnight - Exalgo Delivery USA',
            'Hydromorphone Overnight Shipping - Buy Strong Pain Meds Online'
        ],
        'blog-buy-lexapro-online-overnight': [
            'Buy Lexapro Online Overnight - Escitalopram Anxiety Guide 2024',
            'Order Lexapro Online Overnight - Cipralex Delivery USA',
            'Lexapro Overnight Shipping - Buy SSRI Meds Online Fast'
        ],
        'blog-buy-lorazepam-online-overnight': [
            'Buy Lorazepam Online Overnight - Generic Ativan Guide 2024',
            'Order Lorazepam Online Overnight - Anxiety Med Delivery USA',
            'Lorazepam Overnight Shipping - Buy Benzos Online No RX'
        ],
        'blog-buy-lorcet-online-overnight': [
            'Buy Lorcet Online Overnight - Hydrocodone Pain Guide 2024',
            'Order Lorcet Online Overnight - Lorcet Plus Delivery USA',
            'Lorcet Overnight Shipping - Buy Pain Pills Online Fast'
        ],
        'blog-buy-lortab-online-overnight': [
            'Buy Lortab Online Overnight - Hydrocodone APAP Guide 2024',
            'Order Lortab Online Overnight - Pain Relief Delivery USA',
            'Lortab Overnight Shipping - Buy Hydrocodone Online No RX'
        ],
        'blog-buy-meridia-online-overnight': [
            'Buy Meridia Online Overnight - Sibutramine Weight Loss Guide 2024',
            'Order Meridia Online Overnight - Reductil Delivery USA',
            'Meridia Overnight Shipping - Buy Diet Pills Online Fast'
        ],
        'blog-buy-methadone-online-overnight': [
            'Buy Methadone Online Overnight - Opioid Treatment Guide 2024',
            'Order Methadone Online Overnight - Dolophine Delivery USA',
            'Methadone Overnight Shipping - Buy MAT Meds Online Fast'
        ],
        'blog-buy-modafinil-online-overnight': [
            'Buy Modafinil Online Overnight - Provigil Wakefulness Guide 2024',
            'Order Modafinil Online Overnight - Nuvigil Delivery USA',
            'Modafinil Overnight Shipping - Buy Smart Drugs Online Fast'
        ],
        'blog-buy-opana-er-online-overnight': [
            'Buy Opana ER Online Overnight - Oxymorphone Pain Guide 2024',
            'Order Opana ER Online Overnight - Extended Release Delivery USA',
            'Opana ER Overnight Shipping - Buy ER Pain Meds Online'
        ],
        'blog-buy-roxicodone-online-overnight': [
            'Buy Roxicodone Online Overnight - Oxycodone IR Guide 2024',
            'Order Roxicodone Online Overnight - Roxi 30mg Delivery USA',
            'Roxicodone Overnight Shipping - Buy Pain Pills Online Fast'
        ],
        'blog-buy-soma-online-overnight': [
            'Buy Soma Online Overnight - Carisoprodol Muscle Relaxer Guide 2024',
            'Order Soma Online Overnight - Vanadom Delivery USA',
            'Soma Overnight Shipping - Buy Muscle Relaxers Online Fast'
        ],
        'blog-buy-suboxone-online-overnight': [
            'Buy Suboxone Online Overnight - Buprenorphine MAT Guide 2024',
            'Order Suboxone Online Overnight - Zubsolv Bunavail Delivery USA',
            'Suboxone Overnight Shipping - Buy Addiction Meds Online'
        ],
        'blog-buy-subutex-online-overnight': [
            'Buy Subutex Online Overnight - Buprenorphine Guide 2024',
            'Order Subutex Online Overnight - MAT Delivery USA',
            'Subutex Overnight Shipping - Buy Buprenorphine Online Fast'
        ],
        'blog-buy-tapentadol-online-overnight': [
            'Buy Tapentadol Online Overnight - Nucynta Pain Guide 2024',
            'Order Tapentadol Online Overnight - Aspadol Delivery USA',
            'Tapentadol Overnight Shipping - Buy Pain Meds Online Fast'
        ],
        'blog-buy-zolpidem-online-overnight': [
            'Buy Zolpidem Online Overnight - Generic Ambien Sleep Guide 2024',
            'Order Zolpidem Online Overnight - Intermezzo Delivery USA',
            'Zolpidem Overnight Shipping - Buy Sleep Meds Online No RX'
        ],
        'blog-adderall-online-pharmacy-guide': [
            'Best Online Pharmacies for Adderall: Legit & Safe Guide for 2024',
            'Adderall Online Pharmacy Reviews - VIPPS Accredited Pharmacies USA',
            'Where to Buy Adderall Online Legally - Pharmacy Guide 2024'
        ],
        'blog-adderall-overnight-shipping': [
            'Adderall Overnight Shipping: Complete Guide to Fast Delivery in 2024',
            'How to Get Adderall Delivered Overnight - Shipping Options USA',
            'Adderall Next Day Delivery - Overnight Shipping Guide 2024'
        ],
        'blog-post-1': [
            'Top 10 Products for Summer 2024 - Legit Store Blog',
            'Summer 2024 Must-Have Items - Legit Store Product Guide'
        ],
        'blog-post-2': [
            'How to Spot Authentic Products Online - Legit Store Guide',
            'Identify Genuine vs Fake Products - Authentication Guide 2024'
        ],
        'blog-post-3': [
            'Customer Success Stories - Legit Store Reviews & Testimonials',
            'Real Customer Reviews - Legit Store Pharmacy Success Stories'
        ]
    };

    function getPageKey() {
        var path = window.location.pathname;
        var filename = path.substring(path.lastIndexOf('/') + 1) || 'index.html';
        filename = filename.replace('.html', '');
        var dir = path.split('/').filter(function(p) { return p; })[0] || '';

        if (dir === 'blog') {
            return 'blog-' + filename;
        }
        return filename || 'index';
    }

    function rotateH1() {
        var key = getPageKey();
        var pool = h1Pools[key] || h1Pools['index'];
        var h1 = document.querySelector('h1');
        if (!h1) return;

        // Use a hash of the date to pick a consistent variant for 24h,
        // but rotate daily for freshness signals
        var now = new Date();
        var dayHash = now.getFullYear() * 10000 + (now.getMonth() + 1) * 100 + now.getDate();
        var index = dayHash % pool.length;

        // Also add a small random chance to rotate per session for user diversity
        if (Math.random() > 0.7) {
            index = Math.floor(Math.random() * pool.length);
        }

        h1.textContent = pool[index];
    }

    // Run when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', rotateH1);
    } else {
        rotateH1();
    }
})();

