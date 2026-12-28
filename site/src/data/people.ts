// People. Current members come from the record in zmainen/personal (professional/record/people),
// not from mainen-lab/people. `field` is the person's discipline or programme; left out where
// the record doesn't say. Alumni years are from the CV list.

export type Member = { name: string; role: string; field?: string; themes: string[] };

export const members: Member[] = [
  { name: 'Zachary Mainen', role: 'Principal investigator', themes: [] },
  { name: 'Scott Rennie', role: 'Postdoctoral fellow', themes: ['in-the-wild', 'clinical', 'embodiment'] },
  { name: 'Razvan Sandru', role: 'Postdoctoral fellow', field: 'PhD in philosophy', themes: ['first-person', 'clinical'] },
  { name: 'Davide Crombie', role: 'Postdoctoral fellow', themes: ['serotonin', 'foraging', 'altered-states'] },
  { name: 'Lydia Fettweis Neto', role: 'Research technician', themes: ['in-the-wild', 'clinical'] },
  { name: 'Maria Vilela', role: 'Research technician', themes: ['embodiment'] },
  { name: 'Giorgio Gristina', role: 'PhD student', field: 'Anthropology, Instituto de Ci\u00eancias Sociais, University of Lisbon; supervised with Chiara Pussetti', themes: ['first-person'] },
  { name: 'Luke Griles', role: 'PhD student', field: 'ISCTE, Lisbon (field to confirm)', themes: ['first-person'] },
  { name: 'Zuzanna Dedyk', role: 'PhD student', field: '\u00c9cole Pratique des Hautes \u00c9tudes, Paris; supervised with Anne-Lise Saive', themes: ['altered-states', 'in-the-wild'] },
  { name: 'In\u00eas Laranjeira', role: 'PhD student', field: 'Neuroscience, Champalimaud; supervised with Dan McNamee', themes: ['individuality'] },
  { name: 'Anne-Lise Saive', role: 'Visiting scientist', field: 'Institut Lyfe', themes: [] },
  { name: 'Alireza Tavanfar', role: 'Visiting scientist', themes: [] },
  { name: 'Magdalena Paluchowska', role: 'Visiting researcher', themes: ['in-the-wild'] },
];

export const collaborators = [
  { name: 'Alfonso Renart', where: 'Champalimaud', themes: ['foraging', 'embodiment'] },
  { name: 'Dan McNamee', where: 'Champalimaud', themes: ['individuality'] },
  { name: 'Davide Reato and Raphael Steinfeld', where: 'Champalimaud', themes: ['embodiment'] },
  { name: 'Maria Jo\u00e3o Cardoso and the Breast Unit', where: 'Champalimaud', themes: ['clinical'] },
  { name: 'Chiara Pussetti', where: 'Instituto de Ci\u00eancias Sociais, Lisbon', themes: ['first-person'] },
  { name: 'Luca Mazzucato', where: 'University of Oregon', themes: ['foraging'] },
  { name: 'Kyo Iigaya and Pradyumna Sepulveda', where: 'Columbia University', themes: ['in-the-wild'] },
  { name: 'Torben Ott', where: '', themes: ['in-the-wild'] },
  { name: 'Felix Hubert and Alexandre Pouget', where: 'University of Geneva', themes: ['serotonin'] },
  { name: 'International Brain Laboratory', where: '', themes: ['serotonin', 'individuality'] },
];

export const alumni = [
  ['Sol\u00e8ne Sautory', 'PhD 2018\u20132024'],
  ['Guido Meijer', 'Postdoc 2018\u20132023'],
  ['Elisabete Augusto', 'Postdoc 2021\u20132023'],
  ['Romain Ligneul', 'Postdoc 2017\u20132022'],
  ['Fanny Cazettes', 'Postdoc 2016\u20132022'],
  ['Dario Sarra', 'PhD 2017\u20132021'],
  ['Pietro Vertechi', 'PhD 2014\u20132020'],
  ['Madalena Fonseca', 'PhD 2013\u20132020'],
  ['Gautam Agarwal', 'Postdoc 2014\u20132019'],
  ['Eran Lottem', 'Postdoc 2011\u20132018'],
  ['Masayoshi Murakami', 'Postdoc 2006\u20132018'],
  ['Sara Matias', 'PhD 2008\u20132015'],
];
