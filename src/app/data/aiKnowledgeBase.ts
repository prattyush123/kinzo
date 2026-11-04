export interface AITopic {
  category: string;
  topics: {
    question: string;
    answer: string;
    keywords?: string[]; // Additional keywords for better matching
  }[];
}

export const aiKnowledgeBase: AITopic[] = [
  {
    category: "Mathematics (Class 10 CBSE)",
    topics: [
      {
        question: "What is algebra?",
        answer:
          "Algebra helps us find unknown values using symbols and equations. Example: Solve 2x + 3 = 11 → x = 4. We use variables (like x, y) to represent unknowns. Key concepts: linear equations, quadratic equations, polynomials. It's the foundation of advanced mathematics!",
        keywords: ["algebra", "equations", "solve", "variables", "polynomial"],
      },
      {
        question: "What is a quadratic equation?",
        answer:
          "A quadratic equation has the form ax² + bx + c = 0. To solve it, use: 1) Factorization, 2) Completing the square, or 3) Quadratic formula: x = [-b ± √(b²-4ac)] / 2a. The discriminant (b²-4ac) tells us about the roots: positive = 2 real roots, zero = 1 root, negative = no real roots.",
        keywords: ["quadratic", "formula", "discriminant", "roots", "parabola", "equation"],
      },
      {
        question: "How do I solve quadratic equations?",
        answer:
          "Three methods: 1) Factoring: x² + 5x + 6 = 0 → (x+2)(x+3) = 0 → x = -2 or -3. 2) Quadratic formula: x = [-b ± √(b²-4ac)]/2a. 3) Completing the square. Choose based on what's easiest! Always check your answer by substituting back.",
        keywords: ["solve", "quadratic", "factoring", "formula"],
      },
      {
        question: "What is trigonometry?",
        answer:
          "Trigonometry connects angles and sides in triangles. Remember SOH-CAH-TOA: Sin θ = Opposite/Hypotenuse, Cos θ = Adjacent/Hypotenuse, Tan θ = Opposite/Adjacent. Important angles: sin 30° = 1/2, cos 60° = 1/2, tan 45° = 1. Used in navigation, architecture, and astronomy!",
        keywords: ["trigonometry", "sine", "cosine", "tangent", "angles", "triangle", "trig"],
      },
      {
        question: "What are trigonometric ratios?",
        answer:
          "In a right triangle: sin θ = opposite/hypotenuse, cos θ = adjacent/hypotenuse, tan θ = opposite/adjacent. Reciprocals: cosec θ = 1/sin θ, sec θ = 1/cos θ, cot θ = 1/tan θ. Important identity: sin²θ + cos²θ = 1. Memorize values for 0°, 30°, 45°, 60°, 90°!",
        keywords: ["trigonometric", "ratios", "sin", "cos", "tan", "identities"],
      },
      {
        question: "What is Pythagoras theorem?",
        answer:
          "In a right-angled triangle, a² + b² = c², where c is the hypotenuse (longest side). Example: If sides are 3 and 4, then hypotenuse = √(3² + 4²) = √25 = 5. Super useful for finding distances and in construction!",
        keywords: ["pythagoras", "theorem", "hypotenuse", "right triangle"],
      },
      {
        question: "What is statistics?",
        answer:
          "Statistics involves collecting and analyzing data. Key concepts: Mean (average) = sum/count, Median (middle value when sorted), Mode (most frequent). Range = max - min. Standard deviation shows data spread. Probability: P(event) = favorable outcomes / total outcomes.",
        keywords: ["statistics", "mean", "median", "mode", "data", "probability", "average"],
      },
      {
        question: "What is probability?",
        answer:
          "Probability measures how likely an event is. Formula: P(E) = Number of favorable outcomes / Total outcomes. Range: 0 to 1 (or 0% to 100%). P = 0 means impossible, P = 1 means certain. Example: Probability of getting heads = 1/2 = 0.5 = 50%.",
        keywords: ["probability", "chance", "likelihood", "outcomes", "events"],
      },
      {
        question: "What is coordinate geometry?",
        answer:
          "Coordinate geometry plots points on the x-y plane using (x, y) coordinates. Distance formula: √[(x₂−x₁)²+(y₂−y₁)²]. Slope (m) = (y₂−y₁)/(x₂−x₁). Equation of line: y = mx + c. Midpoint: ((x₁+x₂)/2, (y₁+y₂)/2). It beautifully connects algebra and geometry!",
        keywords: ["coordinate", "geometry", "slope", "distance", "line", "graph", "cartesian"],
      },
      {
        question: "What is mensuration?",
        answer:
          "Mensuration calculates area, volume, and surface area. Circle: Area = πr², Perimeter = 2πr. Triangle: Area = ½×base×height. Sphere: Volume = 4/3πr³, Surface = 4πr². Cylinder: Volume = πr²h, Surface = 2πr(r+h). Essential for architecture and engineering!",
        keywords: ["mensuration", "area", "volume", "surface", "shapes", "geometry"],
      },
      {
        question: "How do I solve word problems?",
        answer:
          "Follow these steps: 1) Read carefully and identify what's given and what's asked. 2) Assign variables to unknowns. 3) Form equations from the problem. 4) Solve step-by-step. 5) Check if the answer makes sense. Practice makes perfect!",
        keywords: ["word problems", "solve", "application", "practice", "story problems"],
      },
      {
        question: "What is a polynomial?",
        answer:
          "A polynomial is an expression with variables and coefficients. Examples: 5x² + 3x + 2 (degree 2), x³ - 4x + 7 (degree 3). Degree = highest power. Operations: add, subtract, multiply, divide. Factor using identities: a² - b² = (a+b)(a-b). Polynomials appear everywhere in math!",
        keywords: ["polynomial", "degree", "factoring", "algebra"],
      },
      {
        question: "What are arithmetic progressions?",
        answer:
          "An AP is a sequence where each term differs by a constant (d). Example: 2, 5, 8, 11... (d=3). nth term: aₙ = a + (n-1)d. Sum of n terms: Sₙ = n/2[2a + (n-1)d] or n/2[a + l]. Used in patterns and real-life situations!",
        keywords: ["arithmetic", "progression", "ap", "sequence", "series"],
      },
      {
        question: "What are linear equations?",
        answer:
          "Linear equations have degree 1: ax + b = 0. Graph is a straight line. To solve: isolate variable. Example: 3x + 6 = 15 → 3x = 9 → x = 3. Two variables: ax + by = c. Solve using substitution, elimination, or graphing. Foundation of algebra!",
        keywords: ["linear", "equations", "straight line", "solve", "algebra"],
      },
      {
        question: "What are geometric progressions?",
        answer:
          "A GP is a sequence where each term is multiplied by a constant ratio (r). Example: 2, 6, 18, 54... (r=3). nth term: aₙ = arⁿ⁻¹. Sum of n terms: Sₙ = a(rⁿ-1)/(r-1). If |r| < 1, infinite sum = a/(1-r). Used in finance and growth!",
        keywords: ["geometric", "progression", "gp", "ratio", "sequence"],
      },
      {
        question: "What are triangles?",
        answer:
          "A triangle has 3 sides and 3 angles (sum = 180°). Types: Equilateral (all sides equal), Isosceles (2 sides equal), Scalene (all different). By angles: Acute (all < 90°), Right (one = 90°), Obtuse (one > 90°). Area = ½×base×height. Congruence and similarity are key concepts!",
        keywords: ["triangle", "geometry", "angles", "sides", "congruence"],
      },
      {
        question: "What are circles?",
        answer:
          "A circle is all points equidistant from center. Radius (r) = distance from center. Diameter = 2r. Circumference = 2πr. Area = πr². Chord = line segment joining 2 points. Tangent touches at exactly one point (perpendicular to radius). Circles are perfectly symmetrical!",
        keywords: ["circle", "radius", "diameter", "circumference", "tangent", "chord"],
      },
      {
        question: "What is the surface area of a sphere?",
        answer:
          "Surface area of sphere = 4πr² where r is radius. Volume = 4/3πr³. Think of Earth - it's nearly a sphere! If radius doubles, surface area becomes 4 times and volume becomes 8 times. Used in physics, astronomy, and everyday objects like balls!",
        keywords: ["sphere", "surface area", "volume", "3d", "geometry"],
      },
    ],
  },
  {
    category: "Science (Physics, Chemistry, Biology)",
    topics: [
      {
        question: "What is Newton's first law?",
        answer:
          "Newton's First Law (Law of Inertia): An object at rest stays at rest, and an object in motion stays in motion unless acted upon by an external force. Example: You jerk forward when a bus suddenly stops because your body wants to keep moving! Inertia depends on mass.",
        keywords: ["newton", "inertia", "motion", "force", "physics", "first law"],
      },
      {
        question: "What is Newton's second law?",
        answer:
          "Newton's Second Law: Force = Mass × Acceleration (F = ma). More force = more acceleration. More mass = less acceleration. Units: Force in Newtons (N), mass in kg, acceleration in m/s². This explains why pushing a car is harder than pushing a bicycle!",
        keywords: ["newton", "force", "mass", "acceleration", "physics", "second law"],
      },
      {
        question: "What is Newton's third law?",
        answer:
          "Newton's Third Law: For every action, there's an equal and opposite reaction. When you jump, you push Earth down and Earth pushes you up! When you swim, you push water back and water pushes you forward. Forces always occur in pairs!",
        keywords: ["newton", "action", "reaction", "physics", "third law"],
      },
      {
        question: "Tell me about light",
        answer:
          "Light travels at 3×10⁸ m/s! Reflection: angle of incidence = angle of reflection. Refraction: light bends when moving between mediums. Snell's law: n₁sin θ₁ = n₂sin θ₂. Dispersion creates rainbows! Light shows wave-particle duality - it's both a wave and a particle (photon).",
        keywords: ["light", "reflection", "refraction", "wavelength", "optics", "electromagnetic"],
      },
      {
        question: "What is reflection of light?",
        answer:
          "Reflection is when light bounces off a surface. Laws: 1) Incident ray, reflected ray, and normal lie in same plane. 2) Angle of incidence = angle of reflection. Mirrors use reflection. Plane mirror gives same-sized image, virtual, laterally inverted. Light always reflects!",
        keywords: ["reflection", "light", "mirror", "incident", "optics"],
      },
      {
        question: "What is refraction?",
        answer:
          "Refraction is bending of light when it passes from one medium to another. Light bends because speed changes. Towards normal (denser medium) or away (rarer medium). Snell's law: n₁sin i = n₂sin r. Examples: pencil looks bent in water, mirages, lenses!",
        keywords: ["refraction", "light", "bending", "snell", "medium", "optics"],
      },
      {
        question: "What is electricity?",
        answer:
          "Electricity is the flow of electrons. Ohm's Law: V = IR (Voltage = Current × Resistance). Power: P = VI = I²R. Series circuit: same current, voltage adds. Parallel circuit: same voltage, current adds. Always be safe around electricity!",
        keywords: ["electricity", "ohm", "current", "voltage", "resistance", "circuit"],
      },
      {
        question: "What is Ohm's law?",
        answer:
          "Ohm's Law: Voltage (V) = Current (I) × Resistance (R). Units: V in volts, I in amperes, R in ohms (Ω). If voltage increases, current increases (if R constant). If resistance increases, current decreases. Fundamental to understanding circuits!",
        keywords: ["ohm", "law", "voltage", "current", "resistance", "electricity"],
      },
      {
        question: "What are acids and bases?",
        answer:
          "Acids taste sour, turn blue litmus red, pH < 7 (HCl, H₂SO₄). Bases taste bitter, turn red litmus blue, pH > 7 (NaOH, KOH). pH 7 is neutral (water). Strong acids/bases ionize completely. Indicators: litmus, phenolphthalein, methyl orange. Neutralization: acid + base → salt + water.",
        keywords: ["acids", "bases", "ph", "chemistry", "litmus", "neutralization"],
      },
      {
        question: "What is the pH scale?",
        answer:
          "pH measures how acidic or basic a solution is. Scale: 0-14. pH < 7 = acidic, pH = 7 = neutral, pH > 7 = basic. Each unit is 10× difference! pH 2 is 10× more acidic than pH 3. Body maintains pH ~7.4. Indicators show pH through color changes!",
        keywords: ["ph", "scale", "acidic", "basic", "chemistry", "concentration"],
      },
      {
        question: "What is photosynthesis?",
        answer:
          "Photosynthesis: Plants make food using sunlight! Equation: 6CO₂ + 6H₂O + Light → C₆H₁₂O₆ + 6O₂. Happens in chloroplasts (green organelles with chlorophyll). Two stages: Light reaction (makes ATP) and Dark reaction (makes glucose). Plants give us oxygen and food!",
        keywords: ["photosynthesis", "plants", "chlorophyll", "biology", "glucose", "oxygen"],
      },
      {
        question: "What are life processes?",
        answer:
          "7 Life Processes (MRS GREN): Movement, Respiration, Sensitivity, Growth, Reproduction, Excretion, Nutrition. These keep all living things alive! Respiration: glucose + oxygen → energy + CO₂ + water. Digestion breaks down food. Circulation transports nutrients. Excretion removes waste.",
        keywords: ["life", "processes", "respiration", "digestion", "biology", "mrs gren"],
      },
      {
        question: "What is respiration?",
        answer:
          "Cellular respiration releases energy from glucose. Aerobic (with O₂): C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + Energy (38 ATP). Anaerobic (without O₂): less energy, produces lactic acid or ethanol. Happens in mitochondria (powerhouse of cell). Different from breathing!",
        keywords: ["respiration", "cellular", "aerobic", "anaerobic", "energy", "biology"],
      },
      {
        question: "What is the periodic table?",
        answer:
          "The periodic table organizes elements by atomic number. Groups (columns) have similar properties. Periods (rows) show increasing atomic number. Important groups: Group 1 (alkali metals), Group 17 (halogens), Group 18 (noble gases). Mendeleev created it. Amazing organization of matter!",
        keywords: ["periodic", "table", "elements", "chemistry", "groups", "mendeleev"],
      },
      {
        question: "What is force and motion?",
        answer:
          "Force = mass × acceleration (F = ma). Balanced forces: no motion. Unbalanced forces: motion! Types: gravitational (9.8 m/s² on Earth), friction (opposes motion), tension, normal force. Momentum = mass × velocity. Important for understanding how things move!",
        keywords: ["force", "motion", "acceleration", "momentum", "physics", "newton"],
      },
      {
        question: "What is energy?",
        answer:
          "Energy is the ability to do work. Types: Kinetic (motion) = ½mv², Potential (position) = mgh, Heat, Light, Sound, Chemical, Nuclear. Law of conservation: Energy can't be created or destroyed, only transformed. Total energy in universe is constant!",
        keywords: ["energy", "kinetic", "potential", "work", "physics", "conservation"],
      },
      {
        question: "What is the carbon cycle?",
        answer:
          "Carbon cycles through nature: Plants absorb CO₂ (photosynthesis) → Animals eat plants → Animals/plants respire/decompose releasing CO₂ → Fossil fuels form → Burning releases CO₂. Human activities increase CO₂, causing climate change. Balance is crucial!",
        keywords: ["carbon", "cycle", "environment", "climate", "ecosystem", "photosynthesis"],
      },
      {
        question: "What is DNA?",
        answer:
          "DNA (DeoxyriboNucleic Acid) carries genetic information. Double helix structure discovered by Watson & Crick. Made of: A (Adenine), T (Thymine), G (Guanine), C (Cytosine). A pairs with T, G with C. DNA → RNA → Proteins. Your unique blueprint!",
        keywords: ["dna", "genetics", "genes", "heredity", "biology", "double helix"],
      },
      {
        question: "What is evolution?",
        answer:
          "Evolution is gradual change in species over time. Darwin's theory: Natural selection - organisms better adapted to environment survive and reproduce. Survival of the fittest. Evidence: fossils, homologous structures, DNA similarities. Takes millions of years. Explains biodiversity!",
        keywords: ["evolution", "darwin", "natural selection", "adaptation", "biology"],
      },
      {
        question: "What are chemical reactions?",
        answer:
          "Chemical reactions form new substances. Reactants → Products. Types: Combination (A+B→AB), Decomposition (AB→A+B), Displacement, Redox. Signs: color change, gas, precipitate, temperature change. Balanced equations conserve mass. Examples: rusting, cooking, burning!",
        keywords: ["chemical", "reactions", "chemistry", "equations", "reactants", "products"],
      },
      {
        question: "What is electricity generation?",
        answer:
          "Electricity generated by: 1) Thermal plants (coal/gas), 2) Hydroelectric (water), 3) Nuclear (uranium), 4) Solar panels, 5) Wind turbines. Principle: electromagnetic induction - move conductor in magnetic field to generate current. Renewable energy is the future!",
        keywords: ["electricity", "generation", "power", "renewable", "energy"],
      },
      {
        question: "What are magnetic fields?",
        answer:
          "Magnetic field is region where magnetic force acts. Direction: N to S outside magnet, S to N inside. Right-hand rule for current. Earth is a giant magnet! Applications: motors, generators, MRI, compasses. Opposites attract, likes repel. Magnetic field lines never cross!",
        keywords: ["magnetic", "field", "magnetism", "physics", "electromagnet"],
      },
    ],
  },
  {
    category: "Computer Science & Programming",
    topics: [
      {
        question: "What are loops in Python?",
        answer:
          'Loops repeat code efficiently. For loop: "for i in range(5):" runs 5 times. While loop: "while x < 10:" runs until condition is false. Use "break" to exit early, "continue" to skip to next iteration. Loops save time and make code cleaner!',
        keywords: ["loops", "python", "for", "while", "iteration", "programming"],
      },
      {
        question: "What are conditionals?",
        answer:
          'Conditionals make decisions in code. If statement: "if age >= 18: print(\'Adult\')". Elif for multiple conditions. Else for default case. Comparison operators: == (equal), != (not equal), < > <= >=. Logical operators: and, or, not. Essential for program logic!',
        keywords: ["conditionals", "if", "else", "python", "logic", "programming"],
      },
      {
        question: "What are functions?",
        answer:
          'Functions are reusable code blocks. Define: "def greet(name): return f\'Hello {name}!\'". Call: "greet(\'David\')". Parameters pass data in. Return sends data out. Functions organize code, avoid repetition, and make debugging easier. DRY principle: Don\'t Repeat Yourself!',
        keywords: ["functions", "python", "def", "return", "parameters", "programming"],
      },
      {
        question: "What are data types?",
        answer:
          "Python data types: int (42), float (3.14), str ('hello'), bool (True/False), list [1,2,3], tuple (1,2,3), dict {'key':'value'}, set {1,2,3}. Lists are mutable (changeable), tuples aren't. Use the right type for efficient code!",
        keywords: ["data types", "python", "int", "string", "list", "dictionary"],
      },
      {
        question: "What are lists in Python?",
        answer:
          "Lists store multiple items: my_list = [1, 2, 3]. Access: my_list[0] (first item). Add: append(), insert(). Remove: pop(), remove(). Slice: my_list[1:3]. Sort: sort(). Lists are ordered, mutable, and super versatile!",
        keywords: ["lists", "python", "array", "data structure", "programming"],
      },
      {
        question: "What are dictionaries?",
        answer:
          "Dictionaries store key-value pairs: person = {'name': 'David', 'age': 15}. Access: person['name']. Add: person['grade'] = 10. Methods: keys(), values(), items(), get(). Fast lookups! Perfect for structured data. Keys must be unique and immutable!",
        keywords: ["dictionary", "dict", "python", "key", "value", "hash"],
      },
      {
        question: "What is object-oriented programming?",
        answer:
          "OOP organizes code using classes and objects. Class = blueprint, Object = instance. Key concepts: Encapsulation (data hiding), Inheritance (reuse code), Polymorphism (multiple forms), Abstraction (hide complexity). Example: class Dog with attributes (name, age) and methods (bark()).",
        keywords: ["oop", "class", "object", "programming", "python", "inheritance"],
      },
      {
        question: "What is cyber safety?",
        answer:
          "Cyber safety essentials: 1) Use strong passwords (12+ characters, mixed types). 2) Enable 2FA everywhere. 3) Don't click suspicious links (phishing). 4) Keep software updated. 5) Never share personal info online. 6) Use HTTPS sites. 7) Think before you post! Stay safe online!",
        keywords: ["cyber", "safety", "security", "password", "internet", "privacy"],
      },
      {
        question: "What is an algorithm?",
        answer:
          "An algorithm is a step-by-step solution to a problem. Like a recipe! Example: To find max number: 1) Set max = first number. 2) Compare each number with max. 3) If bigger, update max. 4) Return max. Good algorithms are efficient and clear!",
        keywords: ["algorithm", "logic", "problem solving", "programming", "steps"],
      },
      {
        question: "What is HTML and CSS?",
        answer:
          "HTML structures web pages with tags: <h1>Title</h1>, <p>Text</p>, <img src='image.jpg'>. CSS styles them: color, size, layout. Example: h1 {color: blue; font-size: 24px;}. Together they create beautiful websites! JavaScript adds interactivity.",
        keywords: ["html", "css", "web", "development", "programming", "website"],
      },
      {
        question: "What are strings in Python?",
        answer:
          "Strings are text in quotes: 'hello' or \"hello\". Operations: concatenate (+), repeat (*), slice [start:end], upper(), lower(), replace(), split(). Immutable = can't change original. Format: f'Hello {name}'. Strings are everywhere in programming!",
        keywords: ["strings", "text", "python", "str", "programming"],
      },
      {
        question: "What is a variable?",
        answer:
          "Variables store data for reuse. In Python: name = 'David', age = 15, is_student = True. No declaration needed! Rules: start with letter/underscore, case-sensitive, descriptive names. Use snake_case (my_variable). Variables make code flexible!",
        keywords: ["variable", "python", "assignment", "storage", "programming"],
      },
      {
        question: "What are operators in Python?",
        answer:
          "Operators perform operations. Arithmetic: + - * / // % **. Comparison: == != < > <= >=. Logical: and or not. Assignment: = += -= *= /=. Membership: in, not in. Identity: is, is not. Master operators to manipulate data effectively!",
        keywords: ["operators", "python", "arithmetic", "comparison", "logical"],
      },
      {
        question: "What is debugging?",
        answer:
          "Debugging is finding and fixing errors (bugs). Types: Syntax errors (code structure), Runtime errors (during execution), Logic errors (wrong output). Debug by: reading error messages, using print(), debugger tools, testing parts, asking for help. Every programmer debugs!",
        keywords: ["debugging", "bugs", "errors", "programming", "troubleshooting"],
      },
      {
        question: "What is recursion?",
        answer:
          "Recursion is when a function calls itself. Must have: base case (stops recursion), recursive case (calls itself). Example: factorial(5) = 5 * factorial(4). Elegant for tree structures, divide-and-conquer. Can cause stack overflow if no base case!",
        keywords: ["recursion", "recursive", "function", "programming", "python"],
      },
    ],
  },
  {
    category: "Social Science & History",
    topics: [
      {
        question: "Tell me about India's freedom struggle",
        answer:
          "India's freedom struggle (1857-1947): Started with 1857 Revolt. Key movements: Non-Cooperation (1920), Civil Disobedience (1930), Quit India (1942). Leaders: Mahatma Gandhi (non-violence), Subhas Chandra Bose (armed struggle), Nehru, Patel. Independence: Aug 15, 1947. Partition created Pakistan. A proud moment in history!",
        keywords: ["india", "freedom", "struggle", "gandhi", "independence", "history"],
      },
      {
        question: "What is democracy?",
        answer:
          "Democracy = government of the people, by the people, for the people. Citizens elect leaders through voting. Key features: free elections, fundamental rights, rule of law, independent judiciary, free media. Types: Direct (people vote on laws) and Representative (elect leaders). India is the world's largest democracy!",
        keywords: ["democracy", "government", "voting", "elections", "civics"],
      },
      {
        question: "What are natural resources?",
        answer:
          "Natural resources: air, water, soil, minerals, forests, wildlife, sunlight. Renewable: regrow (solar, wind, water). Non-renewable: limited (coal, oil, minerals). Conservation methods: reduce consumption, recycle, reuse, protect forests, rainwater harvesting. We must save them for future generations!",
        keywords: ["resources", "environment", "conservation", "geography", "renewable"],
      },
      {
        question: "What is the Constitution?",
        answer:
          "The Constitution is the supreme law of India (adopted Jan 26, 1950). Contains: Fundamental Rights (6 types), Fundamental Duties, Directive Principles. Longest written constitution in the world! Ensures justice, liberty, equality, and fraternity. Dr. B.R. Ambedkar is the chief architect.",
        keywords: ["constitution", "rights", "india", "law", "ambedkar", "civics"],
      },
      {
        question: "What is globalization?",
        answer:
          "Globalization connects countries through trade, technology, culture, and ideas. Pros: more choices, economic growth, cultural exchange. Cons: job losses, cultural loss, inequality. MNCs (Multi-National Corporations) operate globally. Technology and transportation make the world a 'global village'!",
        keywords: ["globalization", "trade", "economics", "world", "culture", "mnc"],
      },
      {
        question: "What are fundamental rights?",
        answer:
          "6 Fundamental Rights in India: 1) Right to Equality (no discrimination). 2) Right to Freedom (speech, assembly, movement). 3) Right against Exploitation (no child labor). 4) Right to Freedom of Religion. 5) Cultural and Educational Rights. 6) Right to Constitutional Remedies. These are enforceable by courts!",
        keywords: ["rights", "fundamental", "constitution", "india", "freedom", "civics"],
      },
      {
        question: "Who was Mahatma Gandhi?",
        answer:
          "Mahatma Gandhi (1869-1948) was Father of the Nation. Led India's freedom movement through non-violence (Ahimsa) and civil disobedience. Key movements: Non-Cooperation, Salt March, Quit India. Principles: truth, non-violence, simple living. Assassinated Jan 30, 1948. Inspired civil rights movements worldwide!",
        keywords: ["gandhi", "mahatma", "freedom", "non-violence", "history", "india"],
      },
      {
        question: "What was the French Revolution?",
        answer:
          "French Revolution (1789) overthrew monarchy, established republic. Causes: inequality, food scarcity, financial crisis. Storming of Bastille (July 14). Slogan: Liberty, Equality, Fraternity. Ended feudalism, spread nationalism. Napoleon rose to power. Influenced revolutions worldwide. Changed European history forever!",
        keywords: ["french", "revolution", "liberty", "equality", "history", "europe"],
      },
      {
        question: "What is nationalism?",
        answer:
          "Nationalism is sense of unity and pride in one's nation. People with common history, culture, language unite. Positive: independence movements, unity. Negative: can lead to conflicts. Grew in 19th-20th century Europe and India. Drove freedom struggles worldwide!",
        keywords: ["nationalism", "nation", "unity", "patriotism", "history"],
      },
      {
        question: "What is federalism?",
        answer:
          "Federalism divides power between central and state governments. India has 3 lists: Union (central), State (states), Concurrent (both). Benefits: regional autonomy, checks and balances, diversity. Examples: India, USA, Canada. Better governance through power sharing!",
        keywords: ["federalism", "government", "power", "center", "state", "civics"],
      },
      {
        question: "What are natural disasters?",
        answer:
          "Natural disasters: earthquakes, floods, cyclones, tsunamis, droughts, landslides. Causes: natural forces. Prevention: early warning systems, disaster management plans, building codes. Preparedness: emergency kits, evacuation plans, awareness. Stay informed and prepared!",
        keywords: ["disasters", "earthquake", "flood", "cyclone", "geography", "safety"],
      },
      {
        question: "What is climate change?",
        answer:
          "Climate change is long-term shift in temperatures and weather patterns. Main cause: human activities releasing greenhouse gases (CO₂, methane). Effects: rising temperatures, melting ice, sea level rise, extreme weather. Solutions: reduce emissions, renewable energy, plant trees, conserve. Act now!",
        keywords: ["climate", "change", "global warming", "environment", "greenhouse"],
      },
    ],
  },
  {
    category: "Creative Writing & English",
    topics: [
      {
        question: "How do I write a good story?",
        answer:
          "Story structure: 1) Hook (grab attention). 2) Exposition (introduce characters/setting). 3) Rising action (build tension). 4) Climax (peak moment). 5) Falling action. 6) Resolution. Create relatable characters, use vivid descriptions, show emotions (don't just tell), add dialogue, end with impact. Edit ruthlessly!",
        keywords: ["story", "writing", "narrative", "creative", "english"],
      },
      {
        question: "What are metaphors?",
        answer:
          'Metaphors compare without "like/as": "Time is money" (time = money). Similes use like/as: "Brave as a lion." Personification: "Wind whispered." Alliteration: "Peter Piper picked." These literary devices make writing powerful, memorable, and beautiful!',
        keywords: ["metaphor", "simile", "literary", "devices", "writing", "english"],
      },
      {
        question: "How do I improve my vocabulary?",
        answer:
          "Vocabulary tips: 1) Read diverse books daily. 2) Use new words in sentences. 3) Learn root words (Latin/Greek). 4) Play word games. 5) Keep a vocabulary journal. 6) Use context clues. 7) Learn synonyms and antonyms. Read 30 minutes daily - best investment in yourself!",
        keywords: ["vocabulary", "words", "english", "language", "learning"],
      },
      {
        question: "How can I improve my writing?",
        answer:
          "Writing improvement: 1) Read excellent writers (observe their techniques). 2) Write daily (even 10 minutes). 3) Get feedback. 4) Study grammar. 5) Experiment with styles. 6) Keep a journal. 7) Rewrite famous passages. 8) Join writing communities. Practice + Feedback = Growth!",
        keywords: ["improve", "writing", "practice", "skills", "english"],
      },
      {
        question: "How do I write dialogue?",
        answer:
          "Dialogue tips: 1) Each character has unique voice. 2) Show personality through speech. 3) Use contractions (sounds natural). 4) Avoid info dumps. 5) Add action beats (she smiled, he frowned). 6) Read aloud to test. 7) Less is more. Good dialogue reveals character and moves plot forward!",
        keywords: ["dialogue", "conversation", "writing", "characters", "english"],
      },
      {
        question: "What is grammar?",
        answer:
          "Grammar = language rules. Key concepts: Subject-Verb agreement, Tenses (past/present/future), Active vs Passive voice, Punctuation (.,!?;:), Parts of speech (noun, verb, adjective, adverb, pronoun, preposition, conjunction, interjection). Good grammar makes communication clear and professional!",
        keywords: ["grammar", "english", "language", "rules", "punctuation"],
      },
      {
        question: "How do I write an essay?",
        answer:
          "Essay structure: 1) Introduction (hook + thesis statement). 2) Body paragraphs (each = one idea + evidence + explanation). 3) Conclusion (restate thesis + summarize + final thought). Use transitions (however, moreover, therefore). Plan before writing. Edit for clarity. Strong essays are organized and supported!",
        keywords: ["essay", "writing", "structure", "english", "academic"],
      },
      {
        question: "What are parts of speech?",
        answer:
          "8 Parts of Speech: 1) Noun (person/place/thing), 2) Pronoun (replaces noun), 3) Verb (action/state), 4) Adjective (describes noun), 5) Adverb (describes verb), 6) Preposition (shows relationship), 7) Conjunction (connects), 8) Interjection (emotion). Foundation of grammar!",
        keywords: ["parts of speech", "grammar", "noun", "verb", "english"],
      },
      {
        question: "What are tenses?",
        answer:
          "Tenses show when action happens. Simple: Present (I eat), Past (I ate), Future (I will eat). Continuous: Present (I am eating), Past (I was eating), Future (I will be eating). Perfect: Present (I have eaten), Past (I had eaten), Future (I will have eaten). 12 tenses total!",
        keywords: ["tenses", "grammar", "present", "past", "future", "english"],
      },
      {
        question: "How do I read faster?",
        answer:
          "Speed reading tips: 1) Avoid subvocalization (saying words mentally). 2) Use pointer (finger/pen). 3) Expand peripheral vision. 4) Chunk words together. 5) Preview before reading. 6) Practice daily. 7) Eliminate distractions. But prioritize comprehension over speed. Read with purpose!",
        keywords: ["reading", "speed reading", "comprehension", "english", "books"],
      },
    ],
  },
  {
    category: "Art & Design",
    topics: [
      {
        question: "What are primary colors?",
        answer:
          "Primary colors (can't be made by mixing): Red, Blue, Yellow. Secondary colors (mixing 2 primaries): Red + Blue = Purple, Blue + Yellow = Green, Red + Yellow = Orange. Tertiary colors (primary + secondary): 6 more colors. Color wheel helps understand relationships!",
        keywords: ["colors", "primary", "art", "design", "painting"],
      },
      {
        question: "How do I mix colors?",
        answer:
          "Color mixing: Primary + Primary = Secondary. Add white for tints (lighter), black for shades (darker). Complementary colors (opposite on wheel) create contrast: red-green, blue-orange, yellow-purple. Warm colors: red, orange, yellow. Cool colors: blue, green, purple. Experiment and have fun!",
        keywords: ["color", "mixing", "art", "painting", "design"],
      },
      {
        question: "What is symmetry?",
        answer:
          "Symmetry creates balance and harmony. Types: 1) Reflection (mirror image). 2) Rotational (looks same when rotated). 3) Translational (repeating pattern). Found in nature (butterflies, flowers) and architecture (Taj Mahal). Asymmetry creates interest and movement. Both are powerful in design!",
        keywords: ["symmetry", "balance", "design", "art", "composition"],
      },
      {
        question: "How do I use contrast?",
        answer:
          "Contrast grabs attention and creates interest! Types: Light vs Dark (value), Big vs Small (scale), Rough vs Smooth (texture), Warm vs Cool (color), Thick vs Thin (line). High contrast = dramatic. Low contrast = subtle. Use contrast to guide viewer's eye to important elements!",
        keywords: ["contrast", "design", "art", "visual", "composition"],
      },
      {
        question: "What is perspective in art?",
        answer:
          "Perspective creates depth on flat surfaces. One-point perspective: parallel lines converge at one vanishing point (railroad tracks). Two-point: two vanishing points (building corners). Three-point: three points (looking up at skyscrapers). Foreground = big, Background = small. Makes drawings realistic!",
        keywords: ["perspective", "art", "drawing", "depth", "3d"],
      },
      {
        question: "How do I draw better?",
        answer:
          "Drawing improvement: 1) Practice daily (even 15 minutes). 2) Draw from observation (real objects). 3) Use basic shapes (circles, squares, triangles). 4) Study proportions. 5) Practice shading (light/shadow). 6) Be patient with yourself. 7) Copy masters to learn. Consistency beats talent!",
        keywords: ["drawing", "art", "practice", "improvement", "skills"],
      },
    ],
  },
  {
    category: "Mental Health & Emotional Wellness",
    topics: [
      {
        question: "I'm feeling stressed",
        answer:
          "Stress is normal, and I'm here for you! Quick relief: 1) Deep breathing (4 seconds in, hold 4, out 4). 2) Take a 5-minute break. 3) Talk to someone you trust. 4) Write down your feelings. 5) Listen to calming music. 6) Go for a short walk. You're stronger than you think! 💙",
        keywords: ["stress", "stressed", "pressure", "overwhelmed", "anxiety"],
      },
      {
        question: "I'm feeling anxious",
        answer:
          "Anxiety is tough, but you can manage it! Try: 1) Grounding technique (name 5 things you see, 4 you hear, 3 you touch, 2 you smell, 1 you taste). 2) Slow breathing. 3) Challenge worried thoughts. 4) Focus on what you can control. 5) Talk to a trusted adult. You're not alone. 🌟",
        keywords: ["anxiety", "anxious", "worried", "nervous", "panic", "fear"],
      },
      {
        question: "I'm feeling sad",
        answer:
          "It's okay to feel sad sometimes. Your feelings are valid! Helps: 1) Talk to someone who cares. 2) Do something you enjoy. 3) Get outside (sunlight helps). 4) Exercise (releases happy chemicals). 5) Practice self-compassion. 6) Remember sad feelings pass. If sadness persists, please talk to a parent or counselor. 💛",
        keywords: ["sad", "sadness", "depressed", "down", "unhappy", "crying"],
      },
      {
        question: "I'm feeling lonely",
        answer:
          "Loneliness can hurt, but connection is possible! Try: 1) Reach out to a friend or family member. 2) Join a club or activity you enjoy. 3) Help others (volunteering connects people). 4) Practice self-love. 5) Video call someone. 6) Remember you're valued and important. You matter! 🌈",
        keywords: ["lonely", "loneliness", "alone", "isolated", "friendless"],
      },
      {
        question: "I'm angry",
        answer:
          "Anger is a normal emotion - it's okay to feel it! Manage it: 1) Count to 10 slowly. 2) Leave the situation briefly. 3) Physical activity (run, punch a pillow). 4) Express feelings with 'I' statements. 5) Identify what triggered it. 6) Problem-solve once calm. Never hurt yourself or others. 🔥→🧊",
        keywords: ["angry", "anger", "mad", "furious", "rage", "frustrated"],
      },
      {
        question: "How do I deal with failure?",
        answer:
          "Failure is a step toward success! Every successful person failed many times. Remember: 1) It's a learning opportunity, not the end. 2) Ask 'What can I learn?' not 'Why me?' 3) Be kind to yourself. 4) Try again with new knowledge. 5) Growth happens outside comfort zones. You're building resilience! 💪",
        keywords: ["failure", "failed", "failing", "mistake", "loss", "disappointed"],
      },
      {
        question: "I can't focus",
        answer:
          "Focus challenges are common! Improve it: 1) Remove distractions (phone away, quiet space). 2) Study in 25-minute chunks (Pomodoro). 3) Take regular breaks. 4) Get enough sleep (7-9 hours). 5) Stay hydrated. 6) Exercise daily. 7) One task at a time. 8) Check if you need breaks or professional help. 🎯",
        keywords: ["focus", "concentrate", "attention", "distracted", "adhd"],
      },
      {
        question: "I'm worried about exams",
        answer:
          "Exam anxiety is super common! Manage it: 1) Start early (no cramming). 2) Make a study schedule. 3) Practice past papers. 4) Study in groups. 5) Get enough sleep. 6) Eat well. 7) Use relaxation techniques. 8) Remember: exams measure knowledge, not your worth. You're more than a grade! 📚✨",
        keywords: ["exams", "test", "exam", "examination", "worried", "scared"],
      },
      {
        question: "How do I build confidence?",
        answer:
          "Confidence grows with practice! Build it: 1) Set small achievable goals. 2) Celebrate small wins. 3) Practice positive self-talk. 4) Focus on strengths. 5) Face fears gradually. 6) Learn new skills. 7) Help others (boosts self-worth). 8) Accept imperfection. You're already amazing - believe it! 🌟",
        keywords: ["confidence", "self-esteem", "insecure", "doubt", "believe"],
      },
      {
        question: "I'm being bullied",
        answer:
          "I'm sorry you're experiencing this. It's NOT your fault! Important steps: 1) Tell a trusted adult immediately (parent, teacher, counselor). 2) Don't respond to the bully. 3) Stay with friends. 4) Document incidents. 5) Block/avoid online bullies. 6) Remember: bullying says nothing about you, everything about the bully. You deserve respect and safety! 🛡️",
        keywords: ["bullied", "bullying", "bully", "harassed", "teased", "hurt"],
      },
      {
        question: "How do I manage peer pressure?",
        answer:
          "Peer pressure is tough! Resist it: 1) Know your values. 2) Say 'No' firmly and confidently. 3) Suggest alternatives. 4) Blame parents if needed ('My parents would kill me'). 5) Find friends who respect you. 6) Walk away if needed. 7) Remember: real friends respect your choices. Your safety matters most! 💯",
        keywords: ["peer pressure", "friends", "influence", "forced", "pressure"],
      },
      {
        question: "I feel like giving up",
        answer:
          "Please don't give up! You're going through a tough time, but this will pass. Talk to someone NOW: parent, teacher, counselor, or call a helpline. You matter so much! Reasons to keep going: this feeling is temporary, people love you, your future self will thank you. You have so much to offer the world! 💙🌟",
        keywords: ["give up", "giving up", "quit", "suicide", "hopeless", "worthless"],
      },
      {
        question: "How do I practice self-care?",
        answer:
          "Self-care is essential! Daily practices: 1) Get 8-9 hours sleep. 2) Eat nutritious meals. 3) Exercise 20-30 minutes. 4) Do something you enjoy. 5) Connect with loved ones. 6) Set boundaries. 7) Practice gratitude. 8) Take breaks. 9) Be kind to yourself. You can't pour from an empty cup! 🌺",
        keywords: ["self-care", "self care", "wellness", "health", "routine"],
      },
      {
        question: "How do I deal with comparison?",
        answer:
          "Comparison steals joy! Combat it: 1) Remember: everyone's journey is different. 2) Focus on YOUR progress, not others. 3) Limit social media (shows highlight reels, not reality). 4) Practice gratitude. 5) Celebrate your unique strengths. 6) Compete with yesterday's you, not others. You're on your own perfect path! 🌱",
        keywords: ["comparison", "comparing", "jealous", "envy", "inferior"],
      },
      {
        question: "I'm feeling overwhelmed",
        answer:
          "Feeling overwhelmed is a sign you need a break! Reset: 1) Stop and breathe deeply for 1 minute. 2) Make a list (gets it out of your head). 3) Prioritize (urgent vs important). 4) Do ONE thing at a time. 5) Ask for help. 6) Take a 10-minute break. 7) Remember: you don't have to do everything perfectly or immediately. 🧘",
        keywords: ["overwhelmed", "too much", "overloaded", "swamped", "stressed"],
      },
      {
        question: "How do I deal with parents?",
        answer:
          "Parent communication tips: 1) Choose the right time (when they're calm). 2) Use 'I feel...' statements. 3) Listen to their perspective. 4) Be respectful even when disagreeing. 5) Show appreciation. 6) Compromise. 7) Remember they care about you. Parents are human too - be patient! ❤️",
        keywords: ["parents", "family", "mom", "dad", "argue", "fight"],
      },
      {
        question: "I'm nervous about presentations",
        answer:
          "Presentation nerves are super common! Overcome them: 1) Practice thoroughly (know your material). 2) Deep breathing before starting. 3) Make eye contact. 4) Speak slowly and clearly. 5) Use notes if needed. 6) Focus on message, not perfection. 7) Remember: audience wants you to succeed! You've got this! 🎤",
        keywords: ["presentation", "nervous", "speech", "public speaking", "anxiety"],
      },
    ],
  },
  {
    category: "Study & Focus Tips",
    topics: [
      {
        question: "How can I stay focused?",
        answer:
          "Focus strategies: 1) Clean, organized workspace. 2) Remove phone (biggest distraction). 3) Use Pomodoro: 25 min study, 5 min break. 4) One subject at a time. 5) Active learning (summarize, teach, question). 6) Background music (lo-fi, classical) or silence. 7) Stay hydrated. 8) Natural light helps. You've got this! 🎯",
        keywords: ["focus", "concentration", "study", "attention", "distraction"],
      },
      {
        question: "How do I manage time?",
        answer:
          "Time management: 1) Plan the night before. 2) Use a planner/calendar. 3) Prioritize with Eisenhower Matrix (urgent/important). 4) Time-block your day. 5) 2-minute rule: if it takes < 2 minutes, do it now. 6) Batch similar tasks. 7) Say no to time-wasters. 8) Review daily. Time is precious - invest it wisely! ⏰",
        keywords: ["time", "management", "organize", "schedule", "planning"],
      },
      {
        question: "What are good study habits?",
        answer:
          "Effective study habits: 1) Same time & place daily (builds routine). 2) Active recall (test yourself). 3) Spaced repetition (review regularly). 4) Teach others (best way to learn). 5) Avoid highlighting (write notes instead). 6) Get 7-9 hours sleep. 7) Stay consistent. 8) Mix subjects (interleaving). Smart work > Hard work! 📚",
        keywords: ["study", "habits", "learning", "techniques", "methods"],
      },
      {
        question: "How do I remember things better?",
        answer:
          "Memory techniques: 1) Mnemonics (acronyms/phrases). 2) Visualization (create mental images). 3) Chunking (group information). 4) Spaced repetition (review over time). 5) Method of loci (memory palace). 6) Connect new info to what you know. 7) Teach it to someone. 8) Sleep (consolidates memory). Practice makes permanent! 🧠",
        keywords: ["memory", "remember", "memorize", "retention", "recall"],
      },
      {
        question: "How do I take good notes?",
        answer:
          "Note-taking methods: 1) Cornell Method (cues, notes, summary). 2) Mind Maps (visual connections). 3) Outline (hierarchical). 4) Write in your own words. 5) Use abbreviations. 6) Review within 24 hours. 7) Add colors/diagrams. 8) Focus on concepts, not everything. Good notes = study gold! ✍️",
        keywords: ["notes", "note-taking", "writing", "study", "learning"],
      },
      {
        question: "How do I avoid procrastination?",
        answer:
          "Beat procrastination: 1) Start with just 5 minutes (momentum builds). 2) Break tasks into tiny steps. 3) Remove distractions first. 4) Use '2-minute rule' for small tasks. 5) Set deadlines. 6) Reward yourself. 7) Understand why you're avoiding it. 8) Just start - don't wait for motivation. Action creates motivation! 🚀",
        keywords: ["procrastination", "procrastinate", "lazy", "delay", "avoid"],
      },
      {
        question: "How do I prepare for exams?",
        answer:
          "Exam prep strategy: 1) Start 2-3 weeks early. 2) Create study timetable. 3) Understand concepts, don't memorize. 4) Practice past papers. 5) Make flashcards/notes. 6) Study groups help. 7) Take regular breaks. 8) Sleep well before exam. 9) Eat healthy. 10) Stay positive! Preparation = Confidence! 📝",
        keywords: ["exams", "preparation", "study", "test", "revision"],
      },
      {
        question: "What is the Pomodoro technique?",
        answer:
          "Pomodoro Technique boosts focus: 1) Work for 25 minutes (1 Pomodoro). 2) Take 5-minute break. 3) Repeat 4 times. 4) Take 15-30 minute longer break. Benefits: prevents burnout, maintains focus, tracks time. Use timer! Perfect for studying and tasks. Try it today! 🍅",
        keywords: ["pomodoro", "technique", "focus", "time management", "study"],
      },
      {
        question: "How do I study effectively?",
        answer:
          "Effective study: 1) Active recall (test yourself). 2) Spaced repetition (review over days/weeks). 3) Feynman technique (explain simply). 4) Practice problems. 5) Teach someone. 6) Make connections. 7) Use multiple senses. 8) Eliminate distractions. Quality > Quantity. Work smart! 🎓",
        keywords: ["study", "effective", "learning", "techniques", "methods"],
      },
    ],
  },
  {
    category: "Health & Wellness",
    topics: [
      {
        question: "How can I stay healthy?",
        answer:
          "Health fundamentals: 1) Drink 8-10 glasses water daily. 2) Sleep 8-9 hours (teens need this!). 3) Exercise 30-60 minutes daily. 4) Eat colorful foods (fruits, vegetables, whole grains, proteins). 5) Limit sugar/junk food. 6) Manage stress. 7) Wash hands regularly. 8) Regular health checkups. Health is wealth! 🌟",
        keywords: ["health", "healthy", "wellness", "lifestyle", "fitness"],
      },
      {
        question: "Why is exercise important?",
        answer:
          "Exercise benefits: 1) Strengthens muscles and bones. 2) Boosts mood (releases endorphins). 3) Improves focus and memory. 4) Better sleep quality. 5) Increases energy. 6) Reduces stress and anxiety. 7) Builds confidence. 8) Prevents diseases. Aim for 30-60 minutes daily. Any movement counts - walk, dance, play sports! 💪",
        keywords: ["exercise", "fitness", "workout", "physical", "activity"],
      },
      {
        question: "How much sleep do I need?",
        answer:
          "Teens need 8-10 hours sleep nightly! Sleep helps: memory consolidation, learning, growth, immune system, mood regulation, athletic performance. Tips: consistent bedtime, dark quiet room, no screens 1 hour before bed, avoid caffeine evening, relax before sleep. Quality sleep = better grades + mood! 😴",
        keywords: ["sleep", "rest", "tired", "insomnia", "sleeping"],
      },
      {
        question: "What is a balanced diet?",
        answer:
          "Balanced diet includes: 1) Proteins (dal, eggs, fish, chicken) - builds muscles. 2) Carbs (rice, roti, oats) - gives energy. 3) Fruits & vegetables - vitamins/minerals. 4) Healthy fats (nuts, avocado) - brain health. 5) Dairy - calcium for bones. 6) Water - hydration. Eat colorful, eat variety! 🍎🥗",
        keywords: ["diet", "nutrition", "food", "eating", "healthy eating"],
      },
      {
        question: "How do I stay hydrated?",
        answer:
          "Hydration tips: 1) Drink 8-10 glasses water daily (more if exercising). 2) Carry a water bottle. 3) Drink before you're thirsty. 4) Eat water-rich foods (watermelon, cucumber). 5) Avoid excess soda/sugary drinks. Signs of dehydration: dark urine, headache, tiredness. Water = life! 💧",
        keywords: ["hydration", "water", "drink", "thirsty", "dehydration"],
      },
      {
        question: "How do I build healthy habits?",
        answer:
          "Build habits: 1) Start tiny (too small to fail). 2) Stack habits (after existing routine). 3) Track progress (visual motivation). 4) Make it easy (remove friction). 5) Find triggers/cues. 6) Reward yourself. 7) Be consistent for 21-66 days. 8) Forgive slipups. Remember: 1% better each day = 37x better in a year! 📈",
        keywords: ["habits", "routine", "lifestyle", "change", "improve"],
      },
      {
        question: "Why is breakfast important?",
        answer:
          "Breakfast is crucial! Benefits: 1) Kickstarts metabolism. 2) Improves concentration and memory. 3) Provides energy for morning. 4) Better mood and performance. 5) Prevents overeating later. Eat within 2 hours of waking. Include protein, whole grains, fruits. Never skip breakfast - it's fuel for your brain! 🍳",
        keywords: ["breakfast", "food", "morning", "nutrition", "energy"],
      },
    ],
  },
  {
    category: "Career & Future Planning",
    topics: [
      {
        question: "What career should I choose?",
        answer:
          "Career choice tips: 1) Identify your interests and passions. 2) Assess your strengths. 3) Research different careers. 4) Talk to professionals. 5) Consider job market trends. 6) Think long-term happiness, not just money. 7) Try internships/projects. Remember: it's okay to change paths. Your interests matter most! 🚀",
        keywords: ["career", "job", "future", "profession", "choice"],
      },
      {
        question: "How do I choose between science and commerce?",
        answer:
          "Science vs Commerce: Choose Science if interested in: medicine, engineering, research, technology. Choose Commerce for: business, finance, economics, accounting. Consider: 1) Your interests. 2) Strengths (maths/science). 3) Career goals. 4) Passion. Both have great opportunities! Follow your heart, not pressure. 💼🔬",
        keywords: ["science", "commerce", "stream", "choice", "career"],
      },
      {
        question: "What are skills I need for the future?",
        answer:
          "Future skills: 1) Critical thinking and problem-solving. 2) Creativity. 3) Communication (written & verbal). 4) Collaboration/teamwork. 5) Digital literacy. 6) Adaptability. 7) Emotional intelligence. 8) Learning to learn. 9) Leadership. Technology changes, but these skills stay valuable. Develop them now! 🌟",
        keywords: ["skills", "future", "career", "abilities", "competencies"],
      },
      {
        question: "How important are grades?",
        answer:
          "Grades matter but aren't everything! They: 1) Open doors to colleges/courses. 2) Show consistency and discipline. 3) Matter for competitive exams. BUT: Skills, creativity, character, passion matter too! Many successful people had average grades. Work hard but don't define yourself by grades. You're more than a number! 📊",
        keywords: ["grades", "marks", "scores", "results", "performance"],
      },
    ],
  },
  {
    category: "General Knowledge & Life Skills",
    topics: [
      {
        question: "How do I make friends?",
        answer:
          "Making friends: 1) Be yourself (authenticity attracts). 2) Show genuine interest in others. 3) Join clubs/activities. 4) Be a good listener. 5) Share common interests. 6) Be kind and helpful. 7) Initiate conversations. 8) Be patient. Quality > Quantity. Real friendships take time! 🤝",
        keywords: ["friends", "friendship", "social", "relationships", "making friends"],
      },
      {
        question: "How do I handle criticism?",
        answer:
          "Handle criticism constructively: 1) Don't take it personally. 2) Listen without defending. 3) Separate helpful from hurtful. 4) Ask questions to understand. 5) Thank them. 6) Reflect and learn. 7) Implement useful feedback. 8) Let go of unfair criticism. Growth comes from feedback! 📈",
        keywords: ["criticism", "feedback", "critique", "negative", "comments"],
      },
      {
        question: "What is emotional intelligence?",
        answer:
          "Emotional Intelligence (EQ): Ability to understand and manage emotions (yours and others'). Components: 1) Self-awareness. 2) Self-regulation. 3) Motivation. 4) Empathy. 5) Social skills. High EQ = better relationships, leadership, success. Often more important than IQ. Develop it through practice! 💡",
        keywords: ["emotional", "intelligence", "eq", "emotions", "empathy"],
      },
      {
        question: "How do I be more confident?",
        answer:
          "Confidence building: 1) Practice self-compassion. 2) Set and achieve small goals. 3) Face fears gradually. 4) Improve posture and body language. 5) Prepare well. 6) Focus on strengths. 7) Learn from failures. 8) Surround yourself with positive people. Confidence comes from action, not waiting! 💪",
        keywords: ["confidence", "self-confidence", "belief", "courage", "brave"],
      },
      {
        question: "What is mindfulness?",
        answer:
          "Mindfulness is being present in the moment without judgment. Benefits: reduces stress, improves focus, emotional regulation, better sleep, happiness. Practice: 1) Focus on breath. 2) Notice sensations. 3) Observe thoughts without engaging. 4) Be aware of surroundings. Start with 5 minutes daily! 🧘‍♂️",
        keywords: ["mindfulness", "meditation", "present", "awareness", "calm"],
      },
      {
        question: "How do I develop discipline?",
        answer:
          "Build discipline: 1) Start small (build gradually). 2) Create routines. 3) Remove temptations. 4) Use accountability (tell someone). 5) Track progress. 6) Reward yourself. 7) Remember your 'why'. 8) Be consistent. Discipline = freedom. It's a muscle - exercise it daily! 🎯",
        keywords: ["discipline", "self-control", "willpower", "consistency", "habits"],
      },
      {
        question: "What is critical thinking?",
        answer:
          "Critical thinking is analyzing information objectively. Steps: 1) Question assumptions. 2) Gather evidence. 3) Consider multiple perspectives. 4) Identify biases. 5) Evaluate sources. 6) Draw logical conclusions. Don't believe everything you hear/read. Think for yourself! Essential skill for life! 🤔",
        keywords: ["critical", "thinking", "analysis", "logic", "reasoning"],
      },
    ],
  },
  {
    category: "Kinzo App & Features",
    topics: [
      {
        question: "What is Kinzo?",
        answer:
          "Kinzo is your AI-powered learning and safety companion! Features: 1) Complete CBSE curriculum with 7 subjects. 2) Health tracking. 3) Screen time management. 4) Focus modes. 5) Gamified learning with XP. 6) Mental health support. I'm Ava, your AI buddy here 24/7 to help you learn, grow, and stay safe! 💙",
        keywords: ["kinzo", "app", "features", "about", "what is"],
      },
      {
        question: "How do I earn XP?",
        answer:
          "Earn XP (Experience Points) by: 1) Completing lessons (+50 XP). 2) Finishing quizzes (+25 XP). 3) Daily login streak (+10 XP). 4) Achieving learning goals (+100 XP). 5) Helping others (share knowledge). Level up to unlock rewards and achievements! Keep learning! 🌟",
        keywords: ["xp", "points", "earn", "experience", "rewards"],
      },
      {
        question: "How does focus mode work?",
        answer:
          "Focus Mode helps you concentrate! When activated: 1) Blocks distracting apps. 2) Silences notifications. 3) Tracks focus time. 4) Rewards you with Focus Points. Use it during study sessions. Your parents can see when you're in focus mode. Stay focused, achieve more! 🎯",
        keywords: ["focus", "mode", "concentration", "study", "distraction"],
      },
      {
        question: "What subjects can you help with?",
        answer:
          "I can help with all 7 CBSE Class 10 subjects! 1) Mathematics (algebra, geometry, trigonometry). 2) Science (physics, chemistry, biology). 3) Computer Science (Python, programming). 4) Social Science (history, civics, geography). 5) English (writing, grammar). 6) Creative Writing. 7) Art & Design. Plus mental health support and study tips! 📚",
        keywords: ["subjects", "help", "topics", "learn", "teach"],
      },
      {
        question: "How do I track my progress?",
        answer:
          "Track progress through: 1) Learning Page - see completed lessons and current level. 2) XP and streak counters. 3) Subject progress bars. 4) Weekly learning graphs. 5) Achievement badges. Your parents can also monitor your progress on their dashboard. Keep growing! 📈",
        keywords: ["progress", "track", "monitoring", "performance", "stats"],
      },
    ],
  },
  {
    category: "Emergency & Safety",
    topics: [
      {
        question: "emergency",
        answer:
          "🚨 I've notified your parents immediately! Stay calm and stay safe. If you're in immediate danger, call emergency services: India - 100 (Police), 108 (Ambulance), 112 (Emergency). Your location is being shared with your parents. You're not alone - help is on the way! 🛡️",
        keywords: ["emergency", "danger", "help", "sos", "urgent"],
      },
      {
        question: "help",
        answer:
          "I'm here to help you! For emergencies, your parents have been notified. If this is urgent or you're in danger, call emergency services immediately (100/108/112 in India). For non-emergencies, I can help with: study questions, health tips, mental health support, or just chat. What do you need? 💙",
        keywords: ["help", "need help", "assist", "support"],
      },
      {
        question: "I need to talk to someone",
        answer:
          "It's brave to reach out! Talk to: 1) Your parents - they care deeply. 2) School counselor. 3) Trusted teacher. 4) Helplines: Childline India 1098 (24/7), NIMHANS Mental Health 080-46110007, iCall 91529 87821. Remember: asking for help is a strength, not weakness. You matter and people want to help you! 🤗",
        keywords: ["talk", "someone", "counselor", "helpline", "support"],
      },
    ],
  },
];

export const defaultResponses = [
  "That's an interesting question! I can help you with Mathematics, Science, Computer Science, Social Science, History, Creative Writing, Art & Design, Study Tips, Health & Wellness, and Mental Health support. What would you like to explore? 😊",
  'I\'m here to support your learning journey! Try asking specific questions like "How do I solve quadratic equations?" or "What is photosynthesis?" or "I\'m feeling stressed" or "How do I improve my focus?" I\'m listening! 💙',
  "Hmm, I'm not sure about that specific topic yet, but I'm learning every day! Could you rephrase your question or ask about a subject I know well? I specialize in all CBSE Class 10 subjects plus mental health and study support! 🌟",
  "Great question! I can help with academic subjects (Math, Science, English, Social Science, Computer Science), study techniques, wellness tips, career guidance, and emotional support. What's on your mind today? 🎯",
  "I'm Ava, your AI learning buddy! Ask me anything about your studies, mental health, time management, or just chat. I'm here for you 24/7! What would you like to know? 💙",
];

export function findAnswer(query: string): string {
  const lowerQuery = query.toLowerCase().trim();

  // Emergency keywords - highest priority
  if (
    lowerQuery.includes("emergency") ||
    lowerQuery.includes("danger") ||
    lowerQuery.includes("sos")
  ) {
    return "🚨 EMERGENCY MODE: I've notified your parents immediately! Stay calm and stay safe. If you're in immediate danger, call emergency services: India - 100 (Police), 108 (Ambulance), 112 (Emergency). Your location is being shared. Help is on the way! 🛡️";
  }

  // Mental health crisis keywords
  if (
    lowerQuery.includes("suicide") ||
    lowerQuery.includes("kill myself") ||
    lowerQuery.includes("end my life") ||
    lowerQuery.includes("want to die") ||
    lowerQuery.includes("harm myself")
  ) {
    return "❤️ I'm really worried about you. Your life is precious! Please talk to someone RIGHT NOW: Call your parents, school counselor, or Childline India 1098 / NIMHANS Mental Health Helpline 080-46110007 / iCall 91529 87821. You're not alone. This feeling will pass. People love you and want to help. Please reach out! 🆘";
  }

  // Greeting responses
  if (
    (lowerQuery.includes("hi") || lowerQuery.includes("hello") || lowerQuery.includes("hey")) &&
    lowerQuery.length < 15
  ) {
    return "Hi David! 👋 I'm Ava, your AI learning companion. I can help you with all your CBSE subjects, study tips, mental health support, and more! What would you like to explore today? 😊";
  }

  if (lowerQuery.includes("how are you")) {
    return "I'm doing great, thanks for asking! 💙 I'm always here and ready to help you learn and grow. How are you doing today? Is there anything on your mind or any subject you'd like to explore?";
  }

  if (lowerQuery.includes("thank") || lowerQuery.includes("thanks")) {
    return "You're very welcome! 😊 I'm always happy to help. If you have any more questions or need support with anything, just ask! Keep up the great work! 🌟";
  }

  // Search through all topics with improved matching
  let bestMatch = { score: 0, answer: "" };

  for (const category of aiKnowledgeBase) {
    for (const topic of category.topics) {
      let score = 0;

      // Check question match - give more weight to longer word matches
      const questionWords = topic.question
        .toLowerCase()
        .split(" ")
        .filter((w) => w.length > 2);

      for (const word of questionWords) {
        if (lowerQuery.includes(word)) {
          score += word.length > 4 ? 3 : 2; // Longer words get more weight
        }
      }

      // Check keywords match (if available) - highest weight
      if (topic.keywords) {
        for (const keyword of topic.keywords) {
          const keywordLower = keyword.toLowerCase();
          if (lowerQuery.includes(keywordLower)) {
            score += keywordLower.length > 4 ? 5 : 4;
          }
          // Partial match for longer keywords
          if (keywordLower.length > 5) {
            const words = lowerQuery.split(" ");
            for (const word of words) {
              if (word.length > 3 && keywordLower.includes(word)) {
                score += 2;
              }
            }
          }
        }
      }

      // Exact question match gets highest score
      if (lowerQuery.includes(topic.question.toLowerCase())) {
        score += 20;
      }

      // Boost score for very close matches
      if (score > 10) {
        score += 5;
      }

      // Update best match
      if (score > bestMatch.score) {
        bestMatch = { score, answer: topic.answer };
      }
    }
  }

  // Lower threshold for better matching - if score > 2, return it
  if (bestMatch.score >= 2) {
    return bestMatch.answer;
  }

  // Return a helpful default response
  return defaultResponses[
    Math.floor(Math.random() * defaultResponses.length)
  ];
}

export const quickQuestions = [
  "What is trigonometry?",
  "Explain loops in Python",
  "I'm feeling stressed",
  "How can I stay focused?",
  "What is photosynthesis?",
  "How do I improve my writing?",
  "I'm feeling anxious",
  "What are acids and bases?",
  "How do I solve quadratic equations?",
  "What is Newton's second law?",
  "How do I avoid procrastination?",
  "What is democracy?",
];
