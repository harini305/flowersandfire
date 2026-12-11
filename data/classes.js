// Class descriptions, verbatim from flowersandfire.yoga/yoga-centre/ (typos kept).
// Mapped to the titles used on the 7–13 December timetable.

const chakra = {
  earth: 'Earth focuses on strengthening our base – our root chakra and foundations. With an emphasis on alignment and bandha activations (muscular activations around a joint complex), we create strength, stability and grounding in our foundations to support a safe and easeful practice.',
  water: 'Focusing on the potent lifeforce energy stored in our hips and the element of water, we play with creative, smooth, graceful and fluid movements to release contractions and blockages in our energetic pathways and recirculate our prana through our physical and subtle body systems.',
  fire: 'Focusing on our core and the element of fire, in this class we will activate our fire body to support, energize and lighten our physical body as we move through strong, core-centered asanas. Great for creating deep strength, determination and an ability to move from centre.',
  air: 'Focusing on the element of air, we become conscious of the animating force of the breath as it expands through our chest cavity, the seat of our lungs, and heart. When we move with an open heart, kind internal dialogue and a receptive relationship to the breath we experience increasing lightness, ease and joy in our practice.',
  ether: 'Focusing on the element of ether we become aware of the energetic centre of sound vibration, our throat and use movement to explore where and how our physical and subtle bodies receive, experience and attune to the vibration of sound.',
  light: 'Focusing on the element of light and our clear-sighted vision, we use our asana practice as a tool for focusing and clarifying our mind. By working with the qualities of the third eye, by cultivating the observer mind and inviting clear perception and insight we are able to explore how powerfully our physical practice is impacted by the mind.',
  crown: 'Our crown chakra has no associated element as it is the chakra that integrates all others and brings us into union with the greater whole. Tying it all together, this class explores the concept of shifting energy up the central channel and moving with awareness of the spinal column.',
};

const styles = {
  sunriseFlow: 'Our Sunrise Flow Classes are medium strength level classes where dynamic movements build from gentle to stronger flow sequences. These classes focus on drawing energy from the elements and prana (vital energy) channels within your body system, circulating and directing this energy to promote a calm, refreshed, and empowered physical and mental state.',
  sunriseVinyasa: 'Vinyasa is a dynamic and strong form of yoga where fluid movements are aligned with the breath. Our morning vinyasa classes focus on drawing in different elemental energies such as the sea and the light of the sun to support and expand our practice, clearing blockages, increasing mindfulness and energizing and strengthening our physical and energetic systems.',
  yogalates: 'Yogalates is a combination of yoga, with its asanas and mindfulness ,and the core-building strength and postural awareness of Pilates. Together they make the perfect East meets West fitness class harnessing the physical and mental benefits of both practices.',
  sunsetYin: 'The moment when the sun starts to sink down into the horizon is a potent time to sink deeply into our body. These deeply relaxing classes allow us to do this using a series of long-held, passive floor poses (up to 7 minutes), helping to calm and balance the mind and body, reduce stress and anxiety and improve flexibility and joint mobility.',
  sunsetYinYang: 'Like warming clay so it becomes more malleable, we start with an active and dynamic sequence to melt muscular contractions and build heat in the body then end with a passive extended floor series giving our bodies space to open through gentle, sustained poses. These classes focus on releasing the energy and tension that has built up from the day, letting it fall away with the setting sun.',
};

const byTitle = {
  'Sunrise Flow': styles.sunriseFlow,
  'Sunday Flow': styles.sunriseFlow,
  'Sunrise Power Flow': styles.sunriseVinyasa,
  'Sunrise Power Vinyasa': styles.sunriseVinyasa,
  'Sunrise Yogalates': styles.yogalates,
  'Sunset Yin': styles.sunsetYin,
  'Sunset Yin Yang Flow': styles.sunsetYinYang,
  'Vinyasa - Earth': chakra.earth,
  'Vinyasa - Water': chakra.water,
  'Vinyasa - Fire': chakra.fire,
  'Vinyasa - Air': chakra.air,
  'Vinyasa - Ether': chakra.ether,
  'Vinyasa - Light': chakra.light,
  'Vinyasa Crown': chakra.crown,
};

export function describe(title) {
  return byTitle[title] || null;
}
