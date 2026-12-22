// Research themes. Each theme page is built from one entry here; papers link to themes by slug
// in papers.json. `draft: true` marks wording that is not settled yet (the human-research
// positioning is still being written); the page shows a small "Draft wording" label for it.
// No animal photos on the site: mouse themes are set as type on colour, not pictures.

export type Theme = {
  slug: string;
  title: string;
  studies: 'Mice' | 'People' | 'Mice and people';
  since: number;
  short: string;
  body: string[];
  photo?: { src: string; alt: string };
  members: string[];
  collaborators: string[];
  alumni: string[];
  related: string[];
  draft?: boolean;
};

export const themes: Theme[] = [
  {
    slug: 'serotonin',
    title: 'Serotonin and surprise',
    studies: 'Mice',
    since: 2009,
    short: 'Serotonin signals when the hidden structure of the world may have changed.',
    body: [
      'Serotonin neurons in the dorsal raphe project across the whole brain, but what they signal has been hard to pin down. Recording and stimulating these neurons in behaving mice, we find that they respond to surprising events and to changes in the structure of a task, not just to reward.',
      'Activating them makes mice wait longer and persist in foraging, changes how fast they learn from reward, and dilates the pupil. Recordings across the brain show that serotonin reshapes neural activity in a subspace separate from the one that carries the animal\u2019s choices.',
      'Our current view is that serotonin reports when the hidden structure of the world may have changed. That signal lets the brain revise its model of the situation without disrupting what it is doing.',
    ],
    members: ['Davide Crombie'],
    collaborators: ['Peter Dayan and Kiyohito Iigaya', 'Felix Hubert and Alexandre Pouget, Geneva', 'Noam Shemesh, Champalimaud', 'International Brain Laboratory'],
    alumni: ['Sachin Ranade', 'Guillaume Dugu\u00e9', 'Masayoshi Murakami', 'Eran Lottem', 'Sara Matias', 'Patr\u00edcia Correia', 'Madalena Fonseca', 'Pietro Vertechi', 'Nicolas Gutierrez-Castellanos', 'Dario Sarra', 'Romain Ligneul', 'Fanny Cazettes', 'Guido Meijer', 'Joana Catarino', 'Sol\u00e8ne Sautory'],
    related: ['foraging', 'altered-states', 'embodiment'],
  },
  {
    slug: 'foraging',
    title: 'Foraging and strategy',
    studies: 'Mice',
    since: 2014,
    short: 'When to give up and move on: hidden decisions, strategies and memory search.',
    body: [
      'A foraging animal has to decide when a patch is exhausted, using evidence it cannot see directly. We built foraging tasks for mice in which the right moment to leave depends on an inferred, hidden state, and recorded across the brain as they play.',
      'Many decision variables are carried at once in frontal cortex, a reservoir from which different strategies can be read out. Which strategy an animal uses is itself a hidden state, and it can change from one session to the next.',
      'The same question, how a system searches a large store of options, applies to memory search and to artificial agents; we have started to study it there too.',
    ],
    members: ['Davide Crombie'],
    collaborators: ['Alfonso Renart, Champalimaud', 'Luca Mazzucato, Oregon'],
    alumni: ['Fanny Cazettes', 'Pietro Vertechi', 'Eran Lottem', 'Masayoshi Murakami', 'Dario Sarra', 'Elisabete Augusto'],
    related: ['serotonin', 'embodiment', 'individuality'],
  },
  {
    slug: 'individuality',
    title: 'Individuality',
    studies: 'Mice',
    since: 2021,
    short: 'Why each mouse solves the same task in its own stable way.',
    body: ['Mice trained on the same task settle into different, stable ways of solving it. With the International Brain Laboratory we study how these individual styles arise and how they change with age.'],
    members: ['In\u00eas Laranjeira'],
    collaborators: ['Dan McNamee, Champalimaud', 'International Brain Laboratory'],
    alumni: [],
    related: ['foraging'],
  },
  {
    slug: 'embodiment',
    title: 'Embodiment',
    studies: 'Mice and people',
    since: 2021,
    short: 'The face, pupil and gaze make hidden decisions visible, in mice and in people.',
    body: [
      'Hidden decision variables are not only inside the brain. A mouse\u2019s facial movements carry the same foraging variables that we find in its cortex, and the pupil tracks serotonin activity.',
      'We use the same idea with people: eye movements and facial expression, recorded during tasks and in the wild, as a readout of what someone is thinking and feeling.',
    ],
    photo: { src: '/photos/seeing-glasses.jpg', alt: 'A participant wearing eye-tracking glasses' },
    members: ['Maria Vilela', 'Scott Rennie'],
    collaborators: ['Alfonso Renart, Champalimaud', 'Davide Reato and Raphael Steinfeld, Champalimaud'],
    alumni: ['Fanny Cazettes', 'Elisabete Augusto'],
    related: ['foraging', 'serotonin', 'in-the-wild'],
  },
  {
    slug: 'altered-states',
    title: 'Altered states',
    studies: 'Mice and people',
    since: 2020,
    short: 'How psychedelics change brain states and experience.',
    body: [
      'Psychedelics act on serotonin receptors and change perception, imagery and the sense of self. We study their effects on brain activity in mice and, in people, on perception, tasting and imagery.',
    ],
    photo: { src: '/photos/submersion.jpg', alt: 'A person moving inside a projected immersive installation' },
    members: ['Davide Crombie', 'Zuzanna Dedyk'],
    collaborators: [],
    alumni: [],
    related: ['serotonin', 'first-person'],
    draft: true,
  },
  {
    slug: 'first-person',
    title: 'First-person experience',
    studies: 'People',
    since: 2019,
    short: 'Taking what people say about their own experience seriously, as data.',
    body: [
      'Much of what matters about the mind is only available from the inside. Cognitive science relies on first-person reports far more than it admits, and rarely treats them with the same care as other measurements.',
      'We develop ways to collect and analyse descriptions of experience, from structured interviews to language models, so that questions usually left to anthropology or qualitative research can be studied with the same rigour as behaviour.',
    ],
    photo: { src: '/photos/sharing-talk.jpg', alt: 'Two people in conversation, seated outdoors' },
    members: ['Razvan Sandru', 'Giorgio Gristina', 'Luke Griles'],
    collaborators: [],
    alumni: ['Jo\u00e3o Rigato'],
    related: ['in-the-wild', 'altered-states'],
    draft: true,
  },
  {
    slug: 'in-the-wild',
    title: 'Behaviour in the wild',
    studies: 'People',
    since: 2023,
    short: 'Seeing, hearing and tasting outside the lab, at festivals and in museums.',
    body: [
      'Laboratory tasks strip away most of what makes experience rich. We take careful measurement out into the world: eye tracking in museums, and experiments on seeing, hearing, tasting and sharing at the Waking Life festival.',
    ],
    photo: { src: '/photos/booths-landscape.jpg', alt: 'Wooden experiment booths in tall grass at the festival' },
    members: ['Scott Rennie', 'Lydia Fettweis Neto', 'Zuzanna Dedyk', 'Magdalena Paluchowska'],
    collaborators: ['Kyo Iigaya and Pradyumna Sepulveda, Columbia', 'Torben Ott'],
    alumni: [],
    related: ['first-person', 'embodiment'],
    draft: true,
  },
  {
    slug: 'clinical',
    title: 'Clinical translation',
    studies: 'People',
    since: 2024,
    short: 'Immersive experiences to ease distress before breast cancer surgery.',
    body: [
      'With the Champalimaud Breast Unit we test whether immersive mindfulness and nature experiences in virtual reality reduce distress before surgery, in a randomised controlled trial.',
    ],
    members: ['Scott Rennie', 'Lydia Fettweis Neto', 'Razvan Sandru'],
    collaborators: ['Maria Jo\u00e3o Cardoso and the Champalimaud Breast Unit'],
    alumni: ['Clara Sampaio Cunha'],
    related: ['first-person'],
  },
];

export const bySlug = Object.fromEntries(themes.map((t) => [t.slug, t]));
