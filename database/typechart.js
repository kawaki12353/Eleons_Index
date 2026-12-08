const chart = {
  Basic: { 
    Earth: 0.5, 
    Soul: 0 
  },

  Martial: {
    Frost: 2, Earth: 2, Basic: 2,
    Psychic: 0.5, Air: 0.5, Bug: 0.5, Fairy: 0.5,
    Soul: 0
  },

  Fire: {
    Flora: 2, Frost: 2, Bug: 2,
    Water: 0.5, Fire: 0.5, Air: 0.5, Earth: 0.5
  },

  Water: {
    Fire: 2, Earth: 2,
    Flora: 0.5, Electric: 0.5, Water: 0.5
  },

  Flora: {
    Water: 2, Earth: 2, Electric: 2,
    Fire: 0.5, Flora: 0.5, Soul: 0.5, Mystic: 0.5
  },

  Earth: {
    Fire: 2, Electric: 2, Air: 2, Toxic: 2,
    Flora: 0.5, Water: 0.5, Martial: 0.5
  },

  Air: {
    Fire: 2, Martial: 2,
    Earth: 0.5, Frost: 0.5, Electric: 0.5
  },

  Frost: {
    Flora: 2, Air: 2,
    Fire: 0.5, Frost: 0.5
  },

  Electric: {
    Water: 2, Air: 2, Bug: 2,
    Earth: 0.5, Flora: 0.5, Electric: 0.5
  },

  Soul: {
    Psychic: 2, Soul: 2, Martial: 2,
    Dark: 0.5, Mystic: 0.5,
    Basic: 0
  },

  Psychic: {
    Martial: 2, Toxic: 2,
    Dark: 0.5, Psychic: 0.5, Bug: 0.5
  },

  Toxic: {
    Flora: 2, Fairy: 2,
    Earth: 0.5, Soul: 0.5, Toxic: 0.5, Bug: 0.5
  },

  Fairy: {
    Dark: 2, Mystic: 2, Martial: 2,
    Soul: 0.5, Fairy: 0.5
  },

  Dark: {
    Fairy: 2, Soul: 2, Psychic: 2,
    Mystic: 0.5, Toxic: 0.5, Martial: 0.5, Dark: 0.5
  },

  Mystic: {
    Soul: 2, Mystic: 2,
    Psychic: 0.5, Fairy: 0.5
  },

  Bug: {
    Psychic: 2, Toxic: 2, Dark: 2,
    Martial: 0.5, Air: 0.5, Fire: 0.5
  }
};