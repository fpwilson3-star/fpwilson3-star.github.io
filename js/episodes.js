(function () {
  // Add new episodes here (oldest first). Nav links update automatically on all pages.
  const EPISODES = [
    { slug: 'are-sperm-counts-really-declining',           title: 'Are sperm counts really declining?' },
    { slug: 'do-peptide-injections-actually-work',         title: 'Do peptide injections actually work?' },
    { slug: 'cold-plunges-saunas-health-benefits',         title: 'Do cold plunges and saunas work?' },
    { slug: 'glp-1-weight-loss-evidence',                  title: 'GLP-1s for weight loss' },
    { slug: 'does-red-light-therapy-actually-work',        title: 'Does red light therapy work?' },
    { slug: 'are-microplastics-actually-harming-your-health', title: 'Are microplastics harming your health?' },
    { slug: 'do-stem-cell-injections-actually-work',       title: 'Do stem cell injections work?' },
    { slug: 'does-creatine-actually-work',                 title: 'Does creatine actually work?' },
    { slug: 'how-much-protein-do-you-actually-need',       title: 'How much protein do you need?' },
    { slug: 'continuous-glucose-monitors-non-diabetics',   title: 'Do continuous glucose monitors actually work for people without diabetes?' },
    { slug: 'does-hormone-replacement-therapy-actually-work', title: 'Does hormone replacement therapy actually work? What the evidence says in 2026' },
    { slug: 'does-testosterone-replacement-therapy-actually-work', title: 'Does testosterone replacement therapy actually work? What the evidence says about TRT' },

    { slug: 'does-bovine-colostrum-actually-work', title: 'Does bovine colostrum actually do anything?' },

    { slug: 'do-psychedelics-actually-work', title: 'Do Psychedelics Actually Work for Depression, PTSD, and Addiction? What the Evidence Says' },

    { slug: 'does-methylene-blue-actually-work', title: 'Does methylene blue actually do anything? What the evidence says' },

    { slug: 'is-red-meat-actually-bad-for-you', title: 'Is red meat actually bad for you? What the evidence really shows' },

    { slug: 'do-cupping-and-dry-needling-actually-work', title: 'Do Cupping and Dry Needling Actually Work? What the Evidence Says' },

    { slug: 'does-addyi-work-low-sexual-desire-women', title: 'Does Addyi (Flibanserin) Actually Work for Low Sex Drive in Women?' },

    { slug: 'how-much-sleep-do-you-need', title: 'How Much Sleep Do You Actually Need? What the Science Says' },

    { slug: 'are-full-body-scans-worth-it', title: 'Are full-body MRI scans worth it? What the evidence actually shows' },

    { slug: 'how-mrna-vaccines-work', title: 'How do mRNA vaccines actually work, and are they safe?' },

    { slug: 'does-high-cortisol-cause-belly-fat', title: 'Does high cortisol really cause belly fat and heart disease?' },

    { slug: 'pregnancy-brain-what-actually-changes', title: 'Pregnancy Brain: What Actually Changes in Your Brain During and After Pregnancy' },

    { slug: 'is-moderate-drinking-actually-bad-for-you', title: 'Is one drink a day actually bad for you?' },

    { slug: 'what-does-the-sun-actually-do-to-your-health', title: 'What does the sun actually do to your health?' },

    { slug: 'is-gluten-actually-bad-for-you', title: 'Is gluten actually bad for you?' },

    { slug: 'is-fluoride-in-water-safe-and-does-it-still-work', title: 'Is fluoride in drinking water safe, and does it still work?' },

    { slug: 'what-ticks-actually-do-to-your-body', title: 'What ticks actually do to your body, from Lyme to alpha-gal' },

    { slug: 'what-your-poop-says-about-your-health', title: 'What can your poop actually tell you about your health?' },

    { slug: 'are-seed-oils-actually-bad-for-you', title: 'Are seed oils actually bad for you?' },

    { slug: 'are-artificial-sweeteners-bad-for-you', title: 'Are artificial sweeteners actually bad for you?' },

    { slug: 'wellness-fads-grab-bag-what-actually-works', title: 'Wellness, Actually Grabbag! Which wellness fads actually hold up?' },

    { slug: 'what-does-botox-actually-do-is-it-safe', title: 'What does Botox actually do, and is it safe?' },

    { slug: 'what-does-intermittent-fasting-actually-do', title: 'What does intermittent fasting actually do to your body?' },

    { slug: 'is-organic-food-actually-better', title: 'Is organic food actually better for you or the planet?' },

    { slug: 'can-you-actually-cheat-death', title: 'Can you actually cheat death? What the science says about immortality, dying, and near-death experiences' },

    { slug: 'are-artificial-food-dyes-bad-for-you', title: 'Are artificial food dyes actually bad for you?' },

    { slug: 'do-hair-loss-treatments-actually-work', title: 'Do hair loss treatments actually work?' },

    { slug: 'whats-the-deal-with-milk', title: 'What\'s the deal with milk? What the evidence says about whole vs. skim, raw milk, and plant milks' },

    { slug: 'whats-the-deal-with-iron-ferritin-fatigue-supplements', title: 'What\'s the deal with iron? Ferritin, fatigue, and when supplements actually help' },

    { slug: 'what-is-tuberculosis-why-still-deadliest-infection', title: 'What\'s the deal with tuberculosis? Why the world\'s deadliest infection is still here' },

    { slug: 'what-is-the-deal-with-cte-football-brain-injury', title: 'What\'s the deal with CTE? What the evidence says about football, soccer, and kids\' brains' },

    { slug: 'are-carbs-actually-bad-for-you', title: 'Are carbs actually bad for you?' },

  ];

  const linkStyle = 'font-family:var(--font-mono);font-size:0.85rem;color:var(--color-accent);text-decoration:none;';
  const mutedStyle = 'font-family:var(--font-mono);font-size:0.85rem;color:var(--color-muted);';

  document.addEventListener('DOMContentLoaded', function () {
    const nav = document.getElementById('episode-nav');
    if (!nav) return;

    const slug = location.pathname.replace(/^\/podcast\//, '').replace(/\.html$/, '');
    const idx = EPISODES.findIndex(function (e) { return e.slug === slug; });
    if (idx === -1) return;

    const prev = EPISODES[idx - 1];
    const next = EPISODES[idx + 1];

    const prevHTML = prev
      ? '<a href="/podcast/' + prev.slug + '.html" style="' + linkStyle + '">← ' + prev.title + '</a>'
      : '<span style="' + mutedStyle + '">Oldest article</span>';

    const nextHTML = next
      ? '<a href="/podcast/' + next.slug + '.html" style="' + linkStyle + '">' + next.title + ' →</a>'
      : '<span style="' + mutedStyle + '">Newest article</span>';

    nav.innerHTML = prevHTML
      + '<a href="/podcast/" style="' + mutedStyle + '">All articles</a>'
      + nextHTML;
  });
})();
