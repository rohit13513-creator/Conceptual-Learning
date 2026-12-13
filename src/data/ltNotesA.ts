import type { CTopic } from "./carbonNotesTypes";

// Class VIII Science, Light: Mirrors and Lenses (NCERT Curiosity, Chapter 10). Topics 1 to 10: spherical mirrors, images in mirrors,
// uses of mirrors, the laws of reflection, angle relations and the plane mirror, with the solved examples.
// In every text: **bold** makes bold, m^{2} gives a superscript, [a|b] a stacked fraction. A slash is never used.

export const LT_A: CTopic[] = [
  {
    id: "lt1", category: "Mirrors", title: "Spherical Mirrors", heading: "Mirrors That Curve",
    sub: "Concave curves inwards, convex curves outwards.",
    blocks: [
      { t: "p", s: "A shiny steel spoon acts like a mirror, but its images look different from those in a plane mirror. The **inner side**, which curves inwards, shows an **inverted** image of the face. The **outer side**, which bulges outwards, shows an **erect and smaller** image." },
      { t: "dia", id: "li_spoon" },
      { t: "key", title: "Spherical mirror", s: "A mirror whose **reflecting surface is shaped like a part of a hollow sphere**. Examples: the curved mirrors at a science centre and the side-view mirror of a scooter." },
      { t: "table", head: ["Type", "Reflecting surface"], rows: [
        ["Concave mirror", "Curves **inwards** (like the inside of a spoon)"],
        ["Convex mirror", "Curves **outwards** (like the back of a spoon)"],
      ] },
      { t: "dia", id: "li_mirrors" },
      { t: "ul", items: [
        "**Concave mirror**: a spherical mirror whose reflecting surface curves inwards.",
        "**Convex mirror**: a spherical mirror whose reflecting surface curves outwards.",
        "In a diagram, the **hatched (shaded) side** is the non-reflecting back of the mirror.",
      ] },
      { t: "qa", items: [
        ["Which side of a spoon is a concave mirror?", "The **inner side**, which curves inwards."],
        ["Which side of a spoon is a convex mirror?", "The **outer side**, which bulges outwards."],
      ] },
    ],
  },
  {
    id: "lt2", category: "Mirrors", title: "Making and Identifying Mirrors", heading: "How a Mirror Gets Its Shape",
    sub: "The coated side decides the type.",
    blocks: [
      { t: "p", s: "Spherical mirrors are **not cut from a hollow glass sphere**. A flat piece of glass is **ground and polished into a curved shape**. A **thin shiny coating**, such as aluminium, is then applied on one side." },
      { t: "dia", id: "li_making" },
      { t: "ol", items: [
        "Coating on the **outer (bulging) surface**: light reflects from the inner surface, giving a **concave mirror**.",
        "Coating on the **inner (hollow) surface**: light reflects from the outer surface, giving a **convex mirror**.",
      ] },
      { t: "h", s: "Telling the two mirrors apart" },
      { t: "ol", items: [
        "**Side view**: seen from the side at eye level, a concave surface dips in and a convex surface bulges out.",
        "**Image check**: for a nearby object, a concave mirror shows an **enlarged** image and a convex mirror shows a **smaller** one.",
      ] },
    ],
  },
  {
    id: "lt3", category: "Mirrors", title: "Images Formed by Mirrors", heading: "How the Image Changes as the Object Moves Away",
    sub: "Plane, concave and convex mirrors compared.",
    blocks: [
      { t: "key", title: "Image", s: "The **picture of an object** seen in a mirror or through a lens. **Enlarged** means bigger than the object. **Diminished** means smaller than the object." },
      { t: "p", s: "An object is placed in front of each mirror and slowly moved away. The images change in three different ways." },
      { t: "dia", id: "li_images" },
      { t: "ol", items: [
        "**Plane mirror**: the image is always **erect** and of the **same size** as the object.",
        "**Concave mirror**: close to the mirror, the image is **erect and enlarged**. Farther away it becomes **inverted**, first enlarged and then smaller.",
        "**Convex mirror**: the image is always **erect and diminished**, and it gets slightly smaller as the object moves away.",
      ] },
      { t: "note", title: "Lateral inversion", s: "**Lateral inversion** (left appears as right) is seen in all three mirrors." },
      { t: "table", head: ["Feature", "Plane mirror", "Concave mirror", "Convex mirror"], rows: [
        ["Erect or inverted", "Always erect", "Erect when close, inverted when far", "Always erect"],
        ["Size of image", "Same as object", "Enlarged, same or diminished", "Always diminished"],
        ["Effect of distance", "No change in size", "Size and nature both change", "Size decreases slightly"],
        ["Parallel light beam", "Stays parallel", "Converges (comes closer together)", "Diverges (spreads apart)"],
      ] },
    ],
  },
  {
    id: "lt4", category: "Mirrors", title: "Uses of Concave and Convex Mirrors", heading: "Gather the Light or See a Wide View",
    sub: "Why the mirror on a vehicle carries a warning.",
    blocks: [
      { t: "dia", id: "li_uses" },
      { t: "h", s: "Concave mirrors are used where light must be gathered or an enlarged view is needed" },
      { t: "ol", items: [
        "Reflectors of **torches** and **headlights** of cars and scooters.",
        "**Dental mirrors**, which give an enlarged view of teeth when held close.",
        "Mirrors used by **ENT doctors** to examine the ear, nose and throat.",
        "Main mirrors of most modern **reflecting telescopes**.",
        "**Solar cookers** and **solar concentrators**, which gather sunlight to produce heat.",
      ] },
      { t: "h", s: "Convex mirrors are used where a wide view is needed" },
      { t: "ol", items: [
        "**Side-view mirrors** of vehicles show a wide area of the traffic behind.",
        "**Road safety mirrors** at sharp bends and crossings let drivers see vehicles coming from the other side.",
        "**Surveillance mirrors** in big stores let one person watch a large area.",
      ] },
      { t: "key", title: "Objects in mirror are closer than they appear", s: "A convex mirror always forms a **smaller image**, and a smaller image makes a vehicle look **farther away** than it really is. The warning reminds drivers that the vehicle is actually **closer**." },
    ],
  },
  {
    id: "lt5", category: "Mirrors", title: "Solved Examples on Images", heading: "Identifying Mirrors from Their Images",
    sub: "Examples 1 to 5.",
    blocks: [
      { t: "ex", title: "Example 1", q: "A sketch-pen cap is placed in front of three mirrors. Image (i) is small, image (ii) is large, and image (iii) is the same size as the cap. Match each image with a plane, convex or concave mirror.", steps: ["A small erect image is formed only by a **convex mirror**", "A large image close to the mirror is formed by a **concave mirror**", "A same-size image is formed by a **plane mirror**"], ans: "(i) convex mirror, (ii) concave mirror, (iii) plane mirror" },
      { t: "ex", title: "Example 2", q: "Three mirrors lie in front of a graph sheet. The left mirror shows small, tightly packed squares, the middle one shows squares of normal size, and the right one shows large squares. Name the mirrors.", steps: ["Smaller image: left is a **convex mirror**", "Same-size image: middle is a **plane mirror**", "Enlarged image: right is a **concave mirror**"], ans: "Left convex, middle plane, right concave" },
      { t: "ex", title: "Example 3", q: "A woman walks from far away towards a large concave mirror. What does she see?", steps: ["When she is far away, her image is **inverted and small**", "As she comes closer, the inverted image **grows bigger**", "Very close to the mirror, the image becomes **erect and enlarged**"], ans: "Her inverted image keeps increasing in size and finally becomes erect and magnified" },
      { t: "ex", title: "Example 4", q: "In figure (a), the image I of an erect object O is erect and smaller. In figure (b), the image is erect and larger. Which mirrors are these?", steps: ["An erect, smaller image is formed only by a **convex mirror**", "An erect, larger image is formed by a **concave mirror** (object close to it)"], ans: "(a) convex mirror, (b) concave mirror" },
      { t: "ex", title: "Example 5", q: "Statement A: Convex mirrors are preferred for observing the traffic behind. Statement B: Convex mirrors give a much larger view area than plane mirrors. Which option is correct?", steps: ["Both statements are correct", "The wide view (B) is exactly why convex mirrors are chosen (A)"], ans: "Both are correct, and B correctly explains A" },
    ],
  },
  {
    id: "lt6", category: "Reflection", title: "Laws of Reflection", heading: "Two Rules Every Reflected Ray Follows",
    sub: "i = r, and everything lies in one plane.",
    blocks: [
      { t: "p", s: "A **ray** is a straight line with an arrow that shows the path of light. Light travels in straight lines, so rays are drawn with a ruler. A ray falling on a mirror is described by six terms." },
      { t: "dia", id: "li_reflect" },
      { t: "ol", items: [
        "**Incident ray**: the ray that falls on the mirror.",
        "**Reflected ray**: the ray that comes back from the mirror.",
        "**Point of incidence (O)**: the point where the incident ray strikes the mirror.",
        "**Normal**: the line drawn at 90° to the mirror at the point of incidence.",
        "**Angle of incidence (i)**: the angle between the incident ray and the normal.",
        "**Angle of reflection (r)**: the angle between the reflected ray and the normal.",
      ] },
      { t: "key", title: "The two laws of reflection", s: "First, the **angle of incidence is equal to the angle of reflection (i = r)**. Second, the **incident ray, the normal at the point of incidence and the reflected ray all lie in the same plane**." },
      { t: "ul", items: [
        "**First law**: a thin beam from a torch and a comb slit falls on a plane mirror at different angles. Measuring i and r each time shows they are equal.",
        "When the ray falls **along the normal**, i = 0° and so r = 0°. The ray goes back along the same path.",
        "**Second law**: a stiff chart paper is placed under the mirror, with part of it beyond the table edge. The reflected beam is seen on the extended part when the paper is flat. When that part is bent down, the beam is no longer seen on it.",
      ] },
    ],
  },
  {
    id: "lt7", category: "Reflection", title: "Reflection from Spherical Mirrors", heading: "Parallel Beams on Three Mirrors",
    sub: "The laws hold at every point.",
    blocks: [
      { t: "p", s: "The laws of reflection hold for **every mirror: plane, concave and convex**. Each ray obeys **i = r** at its own point of incidence, using the **normal at that point**. Because the surface is curved, the normals at different points point in different directions." },
      { t: "dia", id: "li_parallel" },
      { t: "ol", items: [
        "A **plane mirror** reflects a parallel beam as a **parallel beam**.",
        "A **concave mirror** makes the reflected rays **come together (converge)**.",
        "A **convex mirror** makes the reflected rays **spread out (diverge)**.",
      ] },
      { t: "qa", items: [
        ["Do the laws of reflection hold for a curved mirror?", "Yes. **At every point**, i = r, using the normal at that point."],
        ["Why does a concave mirror converge a parallel beam?", "The normals at different points point towards one another, so the reflected rays are turned **inwards**."],
      ] },
    ],
  },
  {
    id: "lt8", category: "Reflection", title: "Useful Angle Relations", heading: "Four Results from i = r",
    sub: "Angle with the mirror, between rays, deviation and turning.",
    blocks: [
      { t: "p", s: "For a ray falling on a plane mirror with angle of incidence i, four relations follow from i = r." },
      { t: "dia", id: "li_angles" },
      { t: "ol", items: [
        "Angle between the ray and the mirror = **90° − i** (the normal is at 90° to the mirror).",
        "Angle between the incident and reflected rays = i + r = **2i**.",
        "**Deviation** (how much the ray turns) = **180° − 2i**.",
        "Turning the mirror by an angle θ turns the reflected ray by **2θ**.",
      ] },
      { t: "eq", lines: ["i = r", "angle between rays = 2i", "deviation = 180° − 2i"] },
    ],
  },
  {
    id: "lt9", category: "Reflection", title: "Solved Numericals on Reflection", heading: "Angles of Incidence and Reflection",
    sub: "Examples 6 to 15.",
    blocks: [
      { t: "ex", title: "Example 6", q: "The incident ray makes 40° with the normal. What angle does the reflected ray make with the mirror?", steps: ["Given i = 40°, so r = i = 40°", "Angle with mirror = 90° − 40°"], ans: "50°" },
      { t: "ex", title: "Example 7", q: "A ray falls on a plane mirror (i) along the normal (ii) along the normal of a tilted mirror (iii) at 20° from the normal of a tilted mirror. Find the angle of reflection in each case.", steps: ["(i) i = 0°, so r = 0° and the ray returns along its path", "(ii) Still along the normal, so r = 0°", "(iii) i = 20°, so r = 20°, on the other side of the normal"], ans: "(i) 0°, (ii) 0°, (iii) 20°" },
      { t: "ex", title: "Example 8", q: "When light falls along the normal, which statement is true: (i) i = 90° (ii) i = 0° (iii) r = 90° (iv) no reflection takes place?", steps: ["The ray and the normal are the same line, so the angle between them is 0°", "Reflection still takes place, and the ray goes straight back"], ans: "(ii) The angle of incidence is 0°" },
      { t: "ex", title: "Example 9", q: "A ray makes an angle of 25° with the mirror. Find the angle of incidence, the angle of reflection and the angle between the incident and reflected rays.", steps: ["i = 90° − 25° = 65°", "r = i = 65°", "Angle between rays = 2 × 65°"], ans: "i = 65°, r = 65°, angle between rays = 130°" },
      { t: "ex", title: "Example 10", q: "The angle between the incident ray and the reflected ray is 70°. Find the angle of incidence.", steps: ["2i = 70°"], ans: "i = 35°" },
      { t: "ex", title: "Example 11", q: "The incident ray and the reflected ray are at right angles to each other. Find the angle of incidence.", steps: ["2i = 90°"], ans: "i = 45°" },
      { t: "ex", title: "Example 12", q: "Find the deviation of a ray that falls on a plane mirror with an angle of incidence of 30°.", steps: ["Deviation = 180° − 2i", "= 180° − 60°"], ans: "120°" },
      { t: "ex", title: "Example 13", q: "A ray falls on a mirror with i = 30°. The mirror is turned by 10° so that i becomes 40°. By how much does the reflected ray turn?", steps: ["Reflected ray turns by 2 × 10°", "Check: the angle between the rays changes from 2 × 30° = 60° to 2 × 40° = 80°, a change of 20°"], ans: "20°" },
      { t: "ex", title: "Example 14", q: "A ray makes an angle of 28° with a plane mirror. Find x, the angle between the incident ray and the reflected ray.", steps: ["Angle of incidence i = 90° − 28° = 62°", "r = i = 62°", "x = i + r = 62° + 62°"], ans: "x = 124°" },
      { t: "ex", title: "Example 15", q: "For which angle of incidence does the reflected ray make the same angle with the mirror as with the normal?", steps: ["Angle with mirror = 90° − r and angle with normal = r", "90° − r = r, so 2r = 90°"], ans: "r = i = 45°" },
    ],
  },
  {
    id: "lt10", category: "Reflection", title: "Image in a Plane Mirror", heading: "Five Features of the Image",
    sub: "Distances, speeds and the full-length mirror.",
    blocks: [
      { t: "key", title: "Plane mirror image", s: "**Erect**, the **same size**, **laterally inverted** and **as far behind** the mirror as the object is in front." },
      { t: "dia", id: "li_planeimage" },
      { t: "ol", items: [
        "It is **erect**.",
        "It is of the **same size** as the object.",
        "It is **as far behind the mirror** as the object is in front.",
        "It is **laterally inverted** (left appears as right).",
        "It **cannot be caught on a screen**.",
      ] },
      { t: "h", s: "Two quick results" },
      { t: "ol", items: [
        "If the mirror moves by a distance x, the image moves by **2x**.",
        "If a person walks towards a mirror at speed v, the image comes towards the person at speed **2v**.",
      ] },
      { t: "dia", id: "li_fullbody" },
      { t: "note", title: "Full-length image", s: "A mirror **half the height of a person** is enough to see the full body." },
      { t: "ex", title: "Example 16", q: "A boy stands 3 m in front of a plane mirror. How far is his image from him?", steps: ["Image is 3 m behind the mirror", "Distance from boy = 3 + 3"], ans: "6 m" },
      { t: "ex", title: "Example 17", q: "A girl stands 5 m from a mirror and walks 2 m towards it. What is the new distance between her and her image?", steps: ["New distance from mirror = 5 − 2 = 3 m", "Image is 3 m behind the mirror", "Distance = 3 + 3"], ans: "6 m" },
      { t: "ex", title: "Example 18", q: "A plane mirror is moved 4 cm away from a fixed object. By how much does the image move?", steps: ["Image moves twice the mirror's shift", "2 × 4"], ans: "8 cm away from its old position" },
      { t: "ex", title: "Example 19", q: "A person walks towards a plane mirror at 1.5 m per second. How fast does the image approach the person?", steps: ["The image comes towards the mirror at 1.5 m per second", "The person goes towards the mirror at 1.5 m per second", "1.5 + 1.5"], ans: "3 m per second" },
      { t: "ex", title: "Example 20", q: "What is the smallest plane mirror in which a 1.6 m tall person can see the full body?", steps: ["Smallest mirror = half the height", "[1.6|2]"], ans: "0.8 m" },
      { t: "ex", title: "Example 21", q: "A wall clock shows 3:40. What time does its image in a plane mirror seem to show?", steps: ["Lateral inversion makes the mirror time = 11:60 − actual time", "11:60 − 3:40"], ans: "8:20" },
    ],
  },
];
