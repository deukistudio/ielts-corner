const exercises = {
  dictation: {
    category: 'LISTENING · DICTATION',
    title: 'Nghe và bắt lấy âm cuối',
    duration: '12 phút',
    instruction: 'Nghe câu mẫu, nhập lại điều bạn nghe được. Bạn có thể nghe lại trước khi xem đáp án.',
    prompt: 'The report shows a marked improvement in student attendance.',
    source: '',
    inputLabel: 'Câu bạn nghe được',
    placeholder: 'Nhập câu bạn vừa nghe...',
    hint: 'Câu mẫu nói về một báo cáo và sự cải thiện rõ rệt trong số học sinh đi học.',
    mode: 'dictation'
  },
  shadowing: {
    category: 'SPEAKING · SHADOWING',
    title: 'Nói theo nhịp tự nhiên',
    duration: '8 phút',
    instruction: 'Nghe cả câu một lần. Sau đó nói theo, chú ý cụm “been meaning to” và nối âm.',
    prompt: "I've been meaning to try that new place, but I never get round to it.",
    source: "I've been meaning to try that new place, but I never get round to it.",
    inputLabel: 'Ghi lại câu bạn muốn luyện',
    placeholder: 'Viết cụm bạn muốn tập trung...',
    hint: 'Chia câu thành ba cụm: “I’ve been meaning to” · “try that new place” · “but I never get round to it”.',
    mode: 'shadowing'
  },
  chunks: {
    category: 'LISTENING · CHUNK PRACTICE',
    title: 'Gom từ thành cụm nghĩa',
    duration: '10 phút',
    instruction: 'Đọc từng cụm như một đơn vị có nghĩa, rồi hoàn thành câu bằng cụm phù hợp.',
    prompt: 'I have been meaning to start a regular reading habit.',
    source: 'I have ______ start a regular reading habit.',
    inputLabel: 'Cụm còn thiếu',
    placeholder: 'Nhập cụm từ phù hợp...',
    hint: 'Cụm bắt đầu bằng “been” và diễn tả một việc bạn dự định làm từ trước.',
    mode: 'chunks'
  },
  collocations: {
    category: 'VOCABULARY · COLLOCATIONS',
    title: 'Chọn cụm từ đi cùng nhau',
    duration: '5 phút',
    instruction: 'Hoàn thành câu bằng một collocation tự nhiên. Sau đó thử dùng cụm này trong câu của riêng bạn.',
    prompt: 'Local libraries can play a vital role in helping students access resources.',
    source: 'Local libraries can ______ in helping students access resources.',
    inputLabel: 'Collocation còn thiếu',
    placeholder: 'Ví dụ: play a ... role',
    hint: 'Cụm này có nghĩa là “đóng một vai trò thiết yếu”.',
    mode: 'collocations'
  },
  paraphrase: {
    category: 'READING · DEEP PARAPHRASING',
    title: 'Giữ ý, đổi cấu trúc',
    duration: '15 phút',
    instruction: 'Đọc câu gốc. Viết lại bằng cấu trúc khác nhưng giữ nguyên ý chính và mức độ chắc chắn.',
    prompt: 'The number of people choosing to study online has increased significantly.',
    source: 'The number of people choosing to study online has increased significantly.',
    inputLabel: 'Câu diễn đạt lại',
    placeholder: 'Viết lại câu bằng cách diễn đạt của bạn...',
    hint: 'Có thể bắt đầu bằng “There has been a significant rise in...”.',
    mode: 'paraphrase'
  },
  writing: {
    category: 'WRITING · TASK 2',
    title: 'Viết luận điểm rõ ràng',
    duration: '20 phút',
    instruction: 'Trả lời câu hỏi bằng một luận điểm rõ và một lý do cụ thể. Đây là bài luyện tự phản hồi, chưa có chấm điểm AI.',
    prompt: 'Some people believe public transport should be free for everyone. To what extent do you agree or disagree?',
    source: 'Some people believe public transport should be free for everyone. To what extent do you agree or disagree?',
    inputLabel: 'Mở bài hoặc luận điểm chính',
    placeholder: 'Nêu quan điểm và lý do chính...',
    hint: 'Chọn rõ mức độ đồng ý, sau đó nêu một lý do có thể giải thích hoặc chứng minh.',
    mode: 'writing'
  }
};

const practiceBookContent = {
  'practice-01': { listening: 'The weekend market gives local growers a reliable place to sell fresh produce.', speaking: 'I usually plan my week on Sunday evening so busy days feel manageable.', reading: 'Neighbourhood libraries combine quiet study rooms with events that bring residents together.', writing: 'Some people think local councils should spend more on public parks than on shopping areas. Do you agree or disagree?' },
  'practice-02': { listening: 'Students remember new information more effectively when they review it at regular intervals.', speaking: 'A useful teacher can make a difficult idea feel clear by connecting it to everyday life.', reading: 'Universities are expanding flexible courses for learners who need to study alongside work.', writing: 'Some people believe practical skills should receive more attention in schools than academic subjects. To what extent do you agree?' },
  'practice-03': { listening: 'A flexible schedule can help employees balance focused work with family responsibilities.', speaking: 'In my experience, a supportive colleague can make a challenging project much easier.', reading: 'Many employers now evaluate results rather than the number of hours staff spend in an office.', writing: 'Working from home benefits employees and employers, but it can weaken teamwork. Discuss both views and give your opinion.' },
  'practice-04': { listening: 'New housing projects should include safe walking routes and accessible public spaces.', speaking: 'The best part of my neighbourhood is the small park where people meet after work.', reading: 'Well-designed streets encourage residents to walk and spend time in local businesses.', writing: 'Some people prefer living in large cities, while others choose smaller towns. Discuss both views and give your opinion.' },
  'practice-05': { listening: 'Researchers tested the material under several conditions before publishing their findings.', speaking: 'One invention that has changed daily life is the affordable household water filter.', reading: 'Scientific discoveries can improve public services, although their benefits may take years to reach everyone.', writing: 'Governments should spend more money on scientific research than on the arts. To what extent do you agree or disagree?' },
  'practice-06': { listening: 'Regular movement and enough sleep can support both physical health and concentration.', speaking: 'I feel more energetic when I prepare simple meals and take a short walk each day.', reading: 'Community health programmes can make reliable advice easier to access before problems become serious.', writing: 'Some people believe preventing illness is more important than expanding hospital services. Discuss both views and give your opinion.' },
  'practice-07': { listening: 'Wetland restoration can reduce flood risks while providing habitats for local wildlife.', speaking: 'A nearby nature trail helped me notice how much seasonal changes affect the landscape.', reading: 'Protecting native habitats often requires cooperation between residents, scientists and local authorities.', writing: 'Individuals can do little to address climate change unless governments and businesses also act. To what extent do you agree?' },
  'practice-08': { listening: 'Visitors are encouraged to explore smaller towns as well as the region’s famous attractions.', speaking: 'On my last trip, speaking with local residents taught me more than visiting the main sights.', reading: 'Responsible tourism can bring income to a destination while protecting its cultural and natural resources.', writing: 'International tourism brings more benefits than problems to local communities. Discuss both views and give your opinion.' },
  'practice-09': { listening: 'Seasonal ingredients can make familiar dishes both fresher and less expensive.', speaking: 'A family recipe I enjoy is simple, but preparing it together makes it feel special.', reading: 'Food traditions change as families adapt old recipes to new ingredients and lifestyles.', writing: 'Traditional diets are being replaced by convenient processed food. What problems does this cause, and how can they be addressed?' },
  'practice-10': { listening: 'Frequent buses can make it easier for residents to reach jobs beyond the city centre.', speaking: 'I would improve the local bus service by making routes clearer and more frequent.', reading: 'Integrated transport systems reduce the need for short car journeys across busy cities.', writing: 'Cities should make public transport cheaper even if this requires higher taxes. Do you agree or disagree?' },
  'practice-11': { listening: 'Reliable online reporting helps readers compare evidence before sharing a news story.', speaking: 'I use digital tools to organise my work, but I turn off notifications when I need to focus.', reading: 'Technology gives people faster access to information, yet it also increases the need to check sources.', writing: 'Social media has improved communication but has also reduced the quality of public discussion. Discuss both views.' },
  'practice-12': { listening: 'The museum’s new display explains how the objects were used in everyday life.', speaking: 'A local performance I attended showed me how music can connect different generations.', reading: 'Cultural centres preserve local stories while giving artists space to experiment with new forms.', writing: 'Public funding for art and museums is less important than spending on essential services. To what extent do you agree?' },
  'practice-13': { listening: 'Small businesses often grow when they understand the needs of their local customers.', speaking: 'A neighbourhood shop can offer personal service that large online retailers may not provide.', reading: 'Economic growth is more sustainable when its gains reach workers and communities broadly.', writing: 'Economic growth should not be the main measure of a country’s success. Discuss other important measures.' },
  'practice-14': { listening: 'Online lessons allow learners to revisit explanations at a time that suits them.', speaking: 'I learn best when short explanations are followed by a chance to practise independently.', reading: 'Digital courses can widen access to education, but students still benefit from regular feedback.', writing: 'Online education can be as effective as classroom teaching. Discuss both views and give your opinion.' },
  'practice-15': { listening: 'Insulating older buildings can lower energy use without changing how people live.', speaking: 'My household saves electricity by using efficient lights and switching devices off overnight.', reading: 'Investment in renewable energy can create jobs while reducing dependence on imported fuel.', writing: 'The transition to renewable energy should be prioritised even when it raises short-term costs. Do you agree?' },
  'practice-16': { listening: 'Shared community spaces give neighbours more opportunities to meet and help one another.', speaking: 'A family tradition I value is setting aside time each week to catch up without distractions.', reading: 'Strong communities rely on everyday cooperation as much as on formal local organisations.', writing: 'Modern life has made family relationships weaker. To what extent do you agree or disagree?' },
  'practice-17': { listening: 'Learning another language can help people understand different ways of expressing ideas.', speaking: 'When I learn a new phrase, I try to use it in a real conversation that same week.', reading: 'Clear communication depends on listening carefully as well as choosing accurate words.', writing: 'Everyone should learn at least one foreign language at school. Do you agree or disagree?' },
  'practice-18': { listening: 'Historic buildings can reveal how a city’s needs and values have changed over time.', speaking: 'The place that best represents my hometown is the old railway station near the river.', reading: 'Preserving local history helps younger generations understand how their community developed.', writing: 'Historic buildings should be protected even when this limits opportunities for modern development. Discuss both views.' },
  'practice-19': { listening: 'International research partnerships can help countries respond to shared environmental risks.', speaking: 'A global issue I follow is access to clean water, because it affects health and education.', reading: 'Challenges that cross national borders often require shared evidence and coordinated action.', writing: 'Countries should cooperate more closely to solve global problems, even when their priorities differ. To what extent do you agree?' },
  'practice-20': { listening: 'A realistic study plan leaves time for review, rest and unexpected changes.', speaking: 'Before an important test, I focus on steady preparation rather than last-minute study.', reading: 'Practice under timed conditions can reveal which skills need more attention before exam day.', writing: 'Students perform better when they prepare gradually instead of relying on intensive study just before an exam. Discuss both views.' }
};

const bookOneMaterials = {
  dictation: {
    category: 'LISTENING · PART 1',
    title: 'Community centre workshop',
    duration: '10 minutes',
    instruction: 'Listen to the conversation and complete the notes. Try once before revealing the transcript or answer key.',
    prompt: `WOMAN: Hello, Eastwood Community Centre. How can I help?
MAN: I would like to join an evening workshop. Are there places left in photography?
WOMAN: Yes. The Wednesday group meets in the small studio, not the main hall.
MAN: Wednesday works. What time does it start?
WOMAN: At six thirty. It runs for ninety minutes, and the fee is twenty-four pounds for the four-week course.
MAN: Does that include materials?
WOMAN: The printed guide is included, but please bring your own camera. You can borrow one for five pounds per session.
MAN: Great. How do I register?
WOMAN: Complete the online form by Monday. If you need help, come to reception before five o'clock.`,
    source: '',
    inputLabel: 'Your answers · 1–6',
    placeholder: '1. Course\n2. Day\n3. Start time\n4. Session length\n5. Course fee\n6. Register by',
    hint: 'Listen for the day, start time, course length, fee and registration deadline.',
    mode: 'dictation',
    reviewOnly: true,
    materialTitle: 'Listening · Complete the notes',
    material: `EASTWOOD COMMUNITY CENTRE · EVENING WORKSHOP\n\nCourse: 1. __________\nDay: 2. __________\nStart time: 3. __________\nSession length: 4. __________\nFour-week course fee: 5. __________\nRegistration deadline: 6. __________\n\nWrite no more than three words and/or a number for each answer.`,
    transcript: `Listening transcript\n\n${'WOMAN: Hello, Eastwood Community Centre. How can I help?'}\nMAN: I would like to join an evening workshop. Are there places left in photography?\nWOMAN: Yes. The Wednesday group meets in the small studio, not the main hall.\nMAN: Wednesday works. What time does it start?\nWOMAN: At six thirty. It runs for ninety minutes, and the fee is twenty-four pounds for the four-week course.\nMAN: Does that include materials?\nWOMAN: The printed guide is included, but please bring your own camera. You can borrow one for five pounds per session.\nMAN: Great. How do I register?\nWOMAN: Complete the online form by Monday. If you need help, come to reception before five o'clock.`,
    answerKey: '1. Photography\n2. Wednesday\n3. 6:30 (p.m.)\n4. 90 minutes\n5. £24\n6. Monday',
    footerTip: 'listen for key details, then check spelling and numbers.',
    exerciseName: 'Part 1'
  },
  paraphrase: {
    category: 'READING · PASSAGE 1',
    title: 'Rooftop gardens in the city',
    duration: '20 minutes',
    instruction: 'Read the passage and answer questions 1–6. Use evidence from the text, not outside knowledge.',
    prompt: `ROOFTOP GARDENS IN THE CITY\n\nAs cities become warmer and more densely built, planners are looking at spaces that have often been ignored: the roofs above homes, offices and public buildings. A planted roof can provide shade, absorb some rainwater and create a small habitat for insects. It cannot solve every environmental problem, but it can make a useful contribution when it is designed for the local climate.\n\nThe town of Norbridge began a pilot project on the roof of its central library. Before any soil was delivered, engineers checked whether the building could carry the extra weight. The first garden used lightweight containers, herbs and several native flowering plants. Volunteers from nearby streets helped to water the beds, while library staff arranged short workshops for school groups.\n\nThe project produced less food than some residents had expected. Its organisers had never intended the roof to supply a large part of the town’s vegetables. Instead, they measured other results: the roof surface stayed cooler on hot afternoons, rainwater drained more slowly, and visitors used the space as a quiet place to meet. The workshops also gave children a chance to observe pollinators close to home.\n\nRooftop gardens are not suitable for every building. Roof access, maintenance costs and structural limits can rule out a project before planting begins. Norbridge’s planners therefore recommend a building survey and a clear maintenance plan. Their experience suggests that a roof garden works best as one part of a wider approach that includes street trees, parks and careful water management.`,
    source: '',
    inputLabel: 'Your answers · 1–6',
    placeholder: '1. Main purpose\n2. True / False / Not Given\n3. True / False / Not Given\n4. Short answer\n5. Short answer\n6. Short answer',
    hint: 'For True / False / Not Given, decide whether the passage agrees, disagrees, or gives no information.',
    mode: 'paraphrase',
    reviewOnly: true,
    materialTitle: 'Reading passage · Rooftop gardens in the city',
    material: `ROOFTOP GARDENS IN THE CITY\n\nAs cities become warmer and more densely built, planners are looking at spaces that have often been ignored: the roofs above homes, offices and public buildings. A planted roof can provide shade, absorb some rainwater and create a small habitat for insects. It cannot solve every environmental problem, but it can make a useful contribution when it is designed for the local climate.\n\nThe town of Norbridge began a pilot project on the roof of its central library. Before any soil was delivered, engineers checked whether the building could carry the extra weight. The first garden used lightweight containers, herbs and several native flowering plants. Volunteers from nearby streets helped to water the beds, while library staff arranged short workshops for school groups.\n\nThe project produced less food than some residents had expected. Its organisers had never intended the roof to supply a large part of the town’s vegetables. Instead, they measured other results: the roof surface stayed cooler on hot afternoons, rainwater drained more slowly, and visitors used the space as a quiet place to meet. The workshops also gave children a chance to observe pollinators close to home.\n\nRooftop gardens are not suitable for every building. Roof access, maintenance costs and structural limits can rule out a project before planting begins. Norbridge’s planners therefore recommend a building survey and a clear maintenance plan. Their experience suggests that a roof garden works best as one part of a wider approach that includes street trees, parks and careful water management.\n\nQUESTIONS 1–6\n1. Give one environmental benefit of a planted roof.\n2. All buildings in Norbridge can support a rooftop garden. True / False / Not Given\n3. The library project included native flowering plants. True / False / Not Given\n4. Who checked whether the library roof could carry extra weight?\n5. Give one benefit of the garden that was not food production.\n6. Does the writer say rooftop gardens can replace parks and street trees?`,
    answerKey: '1. Shade / rainwater absorption / habitat for insects (any one).\n2. False. The passage says structural limits can rule out some buildings.\n3. True.\n4. Engineers.\n5. A cooler roof, slower rainwater drainage, a place to meet, or a learning space (any one).\n6. No. The passage describes rooftop gardens as one part of a wider approach.',
    footerTip: 'locate evidence in the passage before choosing an answer.',
    exerciseName: 'Passage 1'
  },
  writing: {
    category: 'WRITING · TASKS 1 & 2',
    title: 'Travel to work in Norbridge',
    duration: '40 minutes',
    instruction: 'Choose a task. For Task 1, write at least 150 words; for Task 2, write at least 250 words.',
    prompt: 'Some people believe city councils should prioritise green spaces over parking facilities. To what extent do you agree or disagree?',
    source: '',
    inputLabel: 'Your writing draft',
    placeholder: 'Choose Task 1 or Task 2 above, then write your response here...',
    hint: 'Plan a clear overview or position before adding supporting details.',
    mode: 'writing',
    materialTitle: 'Writing · Choose one task',
    material: `TASK 1 · ACADEMIC\n\nThe table shows the percentage of residents in Norbridge who travelled to work by four methods in 2010 and 2025. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.\n\nMethod — 2010 — 2025\nBus — 28% — 35%\nCar — 52% — 39%\nBicycle — 8% — 16%\nWalking — 12% — 10%\n\nTASK 2\n\nSome people believe city councils should prioritise green spaces over parking facilities. To what extent do you agree or disagree?`,
    footerTip: 'organise the response before writing; support each main point.',
    exerciseName: 'Tasks 1 & 2'
  },
  shadowing: {
    category: 'SPEAKING · PARTS 1–3',
    title: 'Public places and community life',
    duration: '11–14 minutes',
    instruction: 'Answer aloud. Use the timer as a guide: short answers in Part 1, a one-to-two-minute turn in Part 2, and developed opinions in Part 3.',
    prompt: 'Describe a public place in your town that you enjoy visiting. You should say where it is, when you go there, what you do there, and explain why you enjoy it.',
    source: '',
    inputLabel: 'Speaking notes or transcript',
    placeholder: 'Write key points or a transcript of your spoken answer...',
    hint: 'Give a direct answer, add a specific example, and explain why it matters to you.',
    mode: 'speaking',
    materialTitle: 'Speaking test · Parts 1–3',
    material: `PART 1 · HOME AND DAILY LIFE\n1. What do you like about the area where you live?\n2. How often do you visit parks or other public places?\n3. Do you prefer spending free time indoors or outdoors? Why?\n4. Is there a public place you would like to see improved?\n\nPART 2 · LONG TURN\nDescribe a public place in your town that you enjoy visiting.\nYou should say:\n• where it is\n• when you go there\n• what you do there\nand explain why you enjoy it.\n\nTake one minute to make notes, then speak for one to two minutes.\n\nPART 3 · DISCUSSION\n1. Why are public spaces important in cities?\n2. Who should be responsible for maintaining parks and public squares?\n3. How can public spaces be made welcoming to people of different ages?\n4. Do modern cities provide enough quiet places for residents?\n5. What changes might public spaces need in the future?`,
    footerTip: 'extend answers with a reason, example and consequence.',
    exerciseName: 'Parts 1–3'
  }
};

const bookOneFullTests = {
  listening: {
    duration: '30 minutes',
    segments: [
      {
        title: 'Section 1 · Rowing club course booking',
        instruction: 'Questions 1–10 · Complete the form. Write ONE WORD AND/OR A NUMBER for each answer.',
        script: `ANNOUNCER: Part one. You will hear a caller asking about a beginner course at a rowing club. First, you have some time to look at questions one to ten. Now listen and answer questions one to ten.\n\nWOMAN: Riverbank Rowing Club. How can I help?\nMAN: Hello. I saw your beginner course online. I’m Alex Miller.\nWOMAN: Thanks, Mr Miller. The next course starts on Thursday the ninth of May.\nMAN: Is that an evening class?\nWOMAN: Yes, it begins at six fifteen and lasts seventy-five minutes.\nMAN: That suits me. How much is it?\nWOMAN: The four-week course costs thirty-eight pounds. That includes boat hire, but you should bring indoor shoes for the training room.\nMAN: I can do that. Is there a form to complete?\nWOMAN: Yes, please email it to us by the twelfth of May. The address is printed at the bottom of the form.\nMAN: And where do we meet on the first evening?\nWOMAN: At the boathouse reception. It’s just past the main gate.\nMAN: One last thing: how many people are in each group?\nWOMAN: We keep them small, with a maximum of fourteen learners.`,
        questions: [
          { prompt: 'Learner surname', answer: 'Miller' },
          { prompt: 'Course begins on', answer: 'Thursday' },
          { prompt: 'Course start time', answer: '6:15' },
          { prompt: 'Length of each class', answer: '75 minutes' },
          { prompt: 'Fee for the four-week course', answer: '£38' },
          { prompt: 'Bring a pair of', answer: 'indoor shoes' },
          { prompt: 'Email the form by', answer: '12 May' },
          { prompt: 'First meeting point', answer: 'boathouse reception' },
          { prompt: 'Maximum number in a group', answer: '14' },
          { prompt: 'Type of course', answer: 'beginner' }
        ]
      },
      {
        title: 'Section 2 · Greenview Botanic Gardens',
        instruction: 'Questions 11–15 · Complete the notes. Questions 16–20 · Match each activity with a location A–E.',
        script: `ANNOUNCER: Section two. You will hear a guide talking about a volunteer open day at Greenview Botanic Gardens. First, you have some time to look at questions eleven to twenty. Now listen and answer questions eleven to twenty.\n\nGUIDE: Good morning, everyone, and welcome to Greenview Botanic Gardens. Our volunteer open day begins at nine thirty this Saturday. Please meet at the East Gate, where you’ll receive a map and a name badge. The welcome talk is in the Palm House, the large glass building on your map.\n\nAfter the talk, small groups will visit five areas. In the Herb Garden, a gardener will demonstrate how to take cuttings from rosemary and mint. At the Pond Walk, children can look for tadpoles from the viewing platform. The Orchard is hosting a short history walk about the old fruit trees.\n\nIf you are interested in saving water, go to the Glasshouse for a practical demonstration using rainwater barrels. Membership questions and sign-up forms are handled in the Visitor Centre.\n\nThe day ends at one o’clock. Tea is available, but lunch is not provided, so please bring your own. The plant sale will run all morning; its proceeds will support the garden project at Eastfield Primary School. The accessible route is clearly marked in blue on your map. Please keep to the paths and don’t pick any flowers.`,
        questions: [
          { prompt: '11. Open day starts at', answer: '9:30' },
          { prompt: '12. Visitors should meet at the', answer: 'East Gate' },
          { prompt: '13. Welcome talk location', answer: 'Palm House' },
          { prompt: '14. Bring your own', answer: 'lunch' },
          { prompt: '15. Plant sale supports a local', answer: 'school' },
          { prompt: '16. Learn how to take plant cuttings', answer: 'A' },
          { prompt: '17. Look for tadpoles', answer: 'B' },
          { prompt: '18. Hear about the history of fruit trees', answer: 'C' },
          { prompt: '19. See a rainwater-saving demonstration', answer: 'D' },
          { prompt: '20. Ask about garden membership', answer: 'E' }
        ],
        questionExtra: 'Locations: A Herb Garden · B Pond Walk · C Orchard · D Glasshouse · E Visitor Centre'
      },
      {
        title: 'Section 3 · Student research project',
        instruction: 'Questions 21–25 · Choose A, B or C. Questions 26–30 · Complete the notes with ONE WORD AND/OR A NUMBER.',
        script: `ANNOUNCER: Section three. You will hear two students, Farah and Leo, discussing a research project for their college course. First, you have some time to look at questions twenty-one to thirty. Now listen and answer questions twenty-one to thirty.\n\nFARAH: We need to settle the project plan before we meet Dr Evans. I still think we should study how students use the campus café.\nLEO: I agree. It’s a useful topic, and we can collect our own information there instead of relying only on published reports.\nFARAH: Good point. Let’s ask the café manager if we can put a short survey near the entrance.\nLEO: I’ll contact her today. We should aim for thirty responses, and we can test the questions on Tuesday first.\nFARAH: I’ll draft the survey with you. We can ask about visit times, prices and the amount of food people leave unfinished.\nLEO: For the background reading, I can use the college library catalogue. You’re better at making charts, so could you prepare the results display?\nFARAH: Sure. I can also write up the interview notes if we get time to speak with the manager.\nLEO: Let’s divide the rest. I’ll write the short literature review. You can make the poster, and we’ll both present it.\nFARAH: That works. We should meet again on Friday to check the draft.\nLEO: Friday afternoon is fine. I’ll book a study room for two o’clock.`,
        questions: [
          { prompt: '21. Why do they choose the café topic? A It is unusual. B They can collect their own data. C Their tutor suggested it.', answer: 'B' },
          { prompt: '22. Who will contact the café manager? A Farah. B Leo. C Dr Evans.', answer: 'B' },
          { prompt: '23. How many survey responses do they hope to collect? A 20. B 30. C 40.', answer: 'B' },
          { prompt: '24. When will they test the survey? A Monday. B Tuesday. C Friday.', answer: 'B' },
          { prompt: '25. What will they ask about food? A Its temperature. B Leftovers. C Menu design.', answer: 'B' },
          { prompt: '26. Who will prepare the results charts?', answer: 'Farah' },
          { prompt: '27. Who will write the literature review?', answer: 'Leo' },
          { prompt: '28. Who will make the poster?', answer: 'Farah' },
          { prompt: '29. When is the next project meeting?', answer: 'Friday' },
          { prompt: '30. What time is the study room booked?', answer: '2:00' }
        ]
      },
      {
        title: 'Section 4 · Urban pollinators',
        instruction: 'Questions 31–40 · Complete the notes. Write NO MORE THAN TWO WORDS for each answer.',
        script: `ANNOUNCER: Section four. You will hear part of a lecture about pollinating insects in cities. First, you have some time to look at questions thirty-one to forty. Now listen and answer questions thirty-one to forty.\n\nLECTURER: Today I’ll describe a study of pollinating insects in urban neighbourhoods. The team worked in six districts, choosing sites that differed in building density and the amount of vegetation. At each site, observers recorded insect visits to flowers between eight in the morning and midday.\n\nThe most frequent visitors were small wild bees. They collected nectar, but the pollen carried on their bodies also helped plants produce seeds. Flowering plants were most visited when several species were growing close together. Lavender attracted many insects on warm days, while native clover was useful across a longer part of the season.\n\nThe researchers found that parks were important, but they were not the only useful places. Schoolyards, balcony boxes and strips of plants beside roads also provided food. Insects moved more easily between these sites when flowering corridors connected them.\n\nThe team recommends leaving some bare ground and dry stems for nesting. It also advises residents to avoid pesticide use whenever possible. A second study will compare the same sites in winter, when food is scarce, and will test whether small sheltered areas help insects survive cold weather.`,
        questions: [
          { prompt: '31. Number of city districts in the study', answer: 'six' },
          { prompt: '32. Main insects recorded', answer: 'wild bees' },
          { prompt: '33. One substance collected by the insects', answer: 'nectar' },
          { prompt: '34. Flower that attracted many visitors on warm days', answer: 'lavender' },
          { prompt: '35. Another useful plant was native', answer: 'clover' },
          { prompt: '36. A non-park site that provided food', answer: 'schoolyards' },
          { prompt: '37. Connected routes of flowers are called', answer: 'corridors' },
          { prompt: '38. Nesting material can include dry', answer: 'stems' },
          { prompt: '39. Residents are advised to avoid using', answer: 'pesticides' },
          { prompt: '40. The next study will compare sites in', answer: 'winter' }
        ]
      }
    ]
  },
  reading: {
    duration: '60 minutes',
    segments: [
      {
        title: 'Passage 1 · Mapping the old market',
        instruction: 'Questions 1–5 · Write TRUE, FALSE or NOT GIVEN. Questions 6–10 · Complete each sentence with ONE WORD. Questions 11–13 · Choose A, B or C.',
        passage: `MAPPING THE OLD MARKET\n\nWhen the town of Bellford decided to redesign its central market square, planners expected to consult transport records and building plans. They did not expect the most useful evidence to come from a box of handwritten notebooks found in the basement of the town library. The notebooks belonged to a group of shopkeepers who, from 1932 to 1968, recorded the names of stalls, the days they opened and the goods they sold.\n\nThe records were incomplete. Some pages had been damaged by water, and the writers used different spellings for the same streets. Rather than treating the notebooks as a precise account, a team of local historians compared them with photographs, council minutes and a railway delivery ledger. That ledger showed when particular goods arrived, helping the researchers check whether a stall was likely to have operated on a given day.\n\nThe project invited residents to help identify people and places in the photographs. Older visitors recognised several shop owners, while schoolchildren used a digital map to place the businesses on the modern street plan. The activity changed the purpose of the archive: it was no longer simply a source for experts but a shared record that residents could add to and question.\n\nOne discovery concerned the covered arcade on the square’s north side. It was often described in family stories as the first part of the market to open each morning. The notebooks suggest a more complicated pattern. Fish sellers arrived early, but fruit and clothing stalls became busy later. The arcade therefore had no single opening time; activity shifted with the type of trade.\n\nThe historians also found that the market was not only a place to buy food. A small repair stall appears regularly in the notebooks, and several photographs show a noticeboard beside it. Notices advertised music lessons, room rentals and community meetings. Although the team cannot establish how many people used the board, it indicates that information circulated through the market as well as goods.\n\nBellford will use the research in a new walking route. A small exhibition will display copies of the photographs, while the original notebooks remain in the library under controlled conditions. The town’s archivist says the next stage is to record residents’ memories with their permission, so the map can show how the square changed after the notebooks stopped. The project does not claim to reconstruct every day of the market’s past. Instead, it offers a way to connect partial evidence and invite further questions.` ,
        questions: [
          { prompt: '1. The notebooks were discovered during a planned search for market records.', answer: 'FALSE' },
          { prompt: '2. The shopkeepers’ notebooks cover a period of more than thirty years.', answer: 'TRUE' },
          { prompt: '3. The railway ledger helped researchers check delivery dates.', answer: 'TRUE' },
          { prompt: '4. Every resident who joined the project was over sixty years old.', answer: 'NOT GIVEN' },
          { prompt: '5. The original notebooks will be displayed on the walking route.', answer: 'FALSE' },
          { prompt: '6. Some notebook pages were damaged by', answer: 'water' },
          { prompt: '7. Researchers used old market', answer: 'photographs' },
          { prompt: '8. Schoolchildren placed businesses on a digital', answer: 'map' },
          { prompt: '9. A repair stall had a nearby', answer: 'noticeboard' },
          { prompt: '10. The town plans to create a walking', answer: 'route' },
          { prompt: '11. Why did historians compare several sources? A To replace the notebooks. B To check incomplete evidence. C To find a new market site.', answer: 'B' },
          { prompt: '12. What did the arcade records reveal? A All stalls opened together. B Only fish sellers used it. C Trading activity varied by goods.', answer: 'C' },
          { prompt: '13. What is the project’s main aim? A To produce a complete daily record. B To connect evidence and invite contributions. C To move the library archive.', answer: 'B' }
        ]
      },
      {
        title: 'Passage 2 · Repair cafés and practical knowledge',
        instruction: 'Questions 14–18 · Match each paragraph idea with a heading A–E. Questions 19–23 · Complete with ONE OR TWO WORDS. Questions 24–26 · Write TRUE, FALSE or NOT GIVEN.',
        passage: `REPAIR CAFÉS AND PRACTICAL KNOWLEDGE\n\nA. In many towns, a broken toaster or a coat with a torn seam is more likely to be replaced than repaired. Repair cafés offer another option. At a scheduled community session, visitors bring an item and work with a volunteer who has relevant practical experience. The goal is not simply to fix objects; it is to help people understand how repairs are made.\n\nB. The first sessions were often organised informally by a handful of residents. As interest grew, organisers developed basic routines: items were registered on arrival, volunteers described possible risks, and visitors agreed that a repair might not succeed. These procedures made the event easier to run and helped avoid the impression that the café was a free guarantee service.\n\nC. The range of repairs depends on local skills. One group may have a retired electrician who can safely inspect a lamp, while another has volunteers who sew, sharpen garden tools or mend bicycles. Organisers generally refuse work that requires specialist certification or equipment they do not have. This limit can disappoint visitors, but it protects both the volunteer and the owner.\n\nD. Some cafés also keep a simple record of each visit. They note the type of object, whether it was repaired and what materials were used. The figures can show which items are frequently discarded and where information about maintenance might help. However, the numbers do not reveal the full environmental effect: a repaired object may still be replaced soon, while an unsuccessful repair may teach someone a skill they use later.\n\nE. Researchers have begun to study these gatherings as places where practical knowledge is shared. A visitor who learns to replace a zip may later repair a bag at home. In this way, a short conversation at a workbench can influence behaviour beyond the session. Yet it is difficult to measure this change because people rarely report every repair they complete afterwards.\n\nRepair cafés are not a substitute for product makers designing goods that last longer. Nor can volunteer groups solve problems caused by products that are difficult to open or lack replacement parts. Their contribution is more local: they create a meeting place, extend the useful life of some belongings and make repair knowledge visible. A library or neighbourhood hall can become a practical learning space, particularly for people who have never used basic tools. The most successful groups build relationships with community centres and schools, while remaining realistic about the time and expertise volunteers can offer.`,
        questionExtra: 'Headings: A A record with limits · B Learning that continues at home · C Why organisers set safety boundaries · D How repair events began · E More than fixing an object',
        questions: [
          { prompt: '14. Paragraph A', answer: 'E' },
          { prompt: '15. Paragraph B', answer: 'D' },
          { prompt: '16. Paragraph C', answer: 'C' },
          { prompt: '17. Paragraph D', answer: 'A' },
          { prompt: '18. Paragraph E', answer: 'B' },
          { prompt: '19. Visitors usually work with a', answer: 'volunteer' },
          { prompt: '20. Items are registered when they', answer: 'arrive' },
          { prompt: '21. A lamp may be inspected by a retired', answer: 'electrician' },
          { prompt: '22. Records can identify commonly discarded', answer: 'items' },
          { prompt: '23. Repair cafés often meet in a library or neighbourhood', answer: 'hall' },
          { prompt: '24. Organisers promise that every item will be repaired.', answer: 'FALSE' },
          { prompt: '25. Repair cafés can replace manufacturers’ responsibility for durable design.', answer: 'FALSE' },
          { prompt: '26. The passage gives the exact number of repair cafés in Bellford.', answer: 'NOT GIVEN' }
        ]
      },
      {
        title: 'Passage 3 · Sleep, rehearsal and memory',
        instruction: 'Questions 27–31 · Choose A, B, C or D. Questions 32–36 · Write TRUE, FALSE or NOT GIVEN. Questions 37–40 · Complete with ONE WORD ONLY.',
        passage: `SLEEP, REHEARSAL AND MEMORY\n\nPeople often describe sleep as a period in which the brain switches off. Research on learning suggests a more active picture. During sleep, the brain changes the way recently acquired information is represented, strengthening some details and allowing others to fade. This process is not a simple replay of the day. Instead, parts of an experience may be reorganised and linked with knowledge already stored.\n\nExperiments on memory have used different tasks. In one common design, participants learn a list of word pairs or practise a sequence of movements, then sleep or remain awake for a set period. Researchers compare performance later. On average, those who sleep often retain more of what they learned, although the size of the benefit varies by task and by person. A laboratory result cannot show exactly how a student will perform in an ordinary classroom, where motivation, stress and prior knowledge also matter.\n\nSleep itself has several stages. Deep, slow-wave sleep is associated with the stabilisation of some facts and events. Periods of rapid eye movement, or REM sleep, may contribute to emotional processing and the integration of complex experiences. These descriptions are useful, but they should not be treated as fixed divisions: memory involves interactions among stages, and researchers continue to debate how specific each role is.\n\nA separate line of research examines what happens when a learned skill is interrupted. Volunteers who practise a short finger sequence can sometimes perform it more quickly after a brief rest, even without practising during that interval. The improvement is usually small, and it does not mean that rest can replace practice. Rather, it suggests that the brain can continue making adjustments during periods when a person is not deliberately rehearsing.\n\nFor students, the practical message is not to chase an ideal sleep formula. Regular opportunities for sleep, spaced practice and a realistic routine are more dependable than an all-night study session. A short nap may help alertness, but it cannot make up for repeated nights without enough rest. Teachers can support learning by helping students plan review sessions across several days instead of encouraging last-minute cramming.\n\nImportant questions remain. Researchers need to understand how age, health and different learning environments affect sleep-related memory. They also need to distinguish remembering information from being able to use it flexibly. Sleep can support learning, but it is one part of a wider process that includes attention, practice, feedback and the chance to apply new ideas.`,
        questions: [
          { prompt: '27. What is the passage’s main point? A Sleep ends brain activity. B Sleep can reorganise recent learning. C Practice is unnecessary. D All memories become stronger.', answer: 'B' },
          { prompt: '28. Why does the writer mention classroom performance? A To show laboratory findings have limits. B To reject memory experiments. C To compare teachers. D To describe a new task.', answer: 'A' },
          { prompt: '29. What does the writer say about sleep stages? A Their roles are completely settled. B Each stage stores only one memory. C Their effects may interact. D REM sleep prevents learning.', answer: 'C' },
          { prompt: '30. What can happen after practising a finger sequence? A A brief rest may be followed by a small improvement. B The skill is immediately forgotten. C Practice becomes harmful. D Sleep is no longer needed.', answer: 'A' },
          { prompt: '31. What is recommended for students? A Study all night before a test. B Use a regular routine and spaced review. C Avoid naps and feedback. D Learn only during sleep.', answer: 'B' },
          { prompt: '32. Sleep-related memory benefits are identical for every person.', answer: 'FALSE' },
          { prompt: '33. The passage says deep sleep is linked with stabilising some memories.', answer: 'TRUE' },
          { prompt: '34. The finger-sequence experiment involved several weeks of training.', answer: 'NOT GIVEN' },
          { prompt: '35. A nap can fully replace several nights of sleep.', answer: 'FALSE' },
          { prompt: '36. Researchers have already explained how age affects every type of learning.', answer: 'FALSE' },
          { prompt: '37. During sleep, new information may be linked with existing', answer: 'knowledge' },
          { prompt: '38. REM sleep may contribute to emotional', answer: 'processing' },
          { prompt: '39. A short daytime rest is called a', answer: 'nap' },
          { prompt: '40. Students benefit from a realistic study', answer: 'routine' }
        ]
      }
    ]
  }
};

const pageNames = {
  today: 'Hôm nay',
  practice: 'Phòng luyện tập',
  progress: 'Tiến bộ',
  planner: 'Lịch học',
  mock: 'Thi thử',
  settings: 'Giao diện & hồ sơ'
};

let activeExercise = 'dictation';
let activePracticeBook = 'everyday';
let currentExercise = exercises.dictation;
let activeSpeed = 1;
let toastTimer;
let speechTimer;
const bookOneTestSessions = {
  listening: { segmentIndex: 0, answers: Array(40).fill(''), finished: false, score: 0 },
  reading: { segmentIndex: 0, answers: Array(40).fill(''), finished: false, score: 0 }
};

const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

function safeRead(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value === null ? fallback : JSON.parse(value);
  } catch {
    return fallback;
  }
}

function saveLocal(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    showToast('Không lưu được trên thiết bị này.');
  }
}

function updateHomeProfile() {
  const profile = $('.profile-summary');
  if (!profile) return;
  profile.classList.add('home-profile-card');

  const heading = $('.profile-heading', profile);
  heading.classList.add('home-profile-heading');
  $('.profile-avatar', heading).classList.add('home-profile-avatar');
  if (!$('.home-profile-bio', profile)) {
    const bio = document.createElement('p');
    bio.className = 'home-profile-bio';
    bio.textContent = 'Mình đang xây thói quen luyện đều để chạm mục tiêu IELTS.';
    heading.after(bio);
  }

  let records = $('.home-profile-records', profile);
  if (!records) {
    records = document.createElement('div');
    records.className = 'home-profile-records';
    records.setAttribute('aria-label', 'Hồ sơ học tập');
    const items = [
      ['badge', 'Huy hiệu', 'home-profile-badges'],
      ['tests', 'Đề đã làm', 'home-profile-tests'],
      ['hours', 'Giờ hoạt động', 'home-profile-hours']
    ];
    const iconMarkup = {
      badge: '<svg viewBox="0 0 24 24"><path d="m8 3 4 2 4-2 2 4 4 2-2 4 2 4-4 2-2 4-4-2-4 2-2-4-4-2 2-4-2-4 4-2z"/><circle cx="12" cy="12" r="3.5"/></svg>',
      tests: '<svg viewBox="0 0 24 24"><path d="M7 3h8l4 4v14H7z"/><path d="M15 3v5h5M10 13h6M10 17h6"/></svg>',
      hours: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></svg>'
    };
    items.forEach(([icon, label, valueClass]) => {
      const item = document.createElement('div');
      item.className = 'home-profile-record';
      const iconElement = document.createElement('span');
      iconElement.className = 'home-profile-record-icon';
      iconElement.setAttribute('aria-hidden', 'true');
      iconElement.innerHTML = iconMarkup[icon];
      const value = document.createElement('strong');
      value.className = valueClass;
      const caption = document.createElement('small');
      caption.textContent = label;
      item.append(iconElement, value, caption);
      records.append(item);
    });
    $('.profile-link', profile).before(records);
  }

  const earnedBadges = document.querySelectorAll('#view-progress .pb-badges li:not(.locked)').length;
  const testRecords = safeRead('ielts-farmer-test-records', []);
  const savedActiveSeconds = Number(safeRead('ielts-farmer-active-seconds', 0));
  const activeSeconds = Number.isFinite(savedActiveSeconds) ? savedActiveSeconds : 0;
  $('.home-profile-badges', profile).textContent = String(earnedBadges);
  $('.home-profile-tests', profile).textContent = String(Array.isArray(testRecords) ? testRecords.length : 0);
  $('.home-profile-hours', profile).textContent = `${(Number(activeSeconds) / 3600).toFixed(1)}h`;

  const targetBand = localStorage.getItem('ielts-farmer-goal-band') || '6.5';
  const language = document.documentElement.lang;
  const goalSummary = $('.profile-heading>div:last-child>span', profile);
  goalSummary.textContent = language === 'en' ? `IELTS Academic · target ${targetBand}` : `IELTS Academic · mục tiêu ${targetBand}`;
  $('.goal-track>div:first-child>strong small', profile).textContent = `/ ${targetBand}`;
  $('.goal-meter i', profile).style.width = `${Math.min(100, 6 / Number(targetBand) * 100)}%`;
}

function trackActiveStudyTime() {
  let lastActivity = Date.now();
  let lastTick = lastActivity;
  const refreshProfile = () => updateHomeProfile();
  ['pointerdown', 'keydown', 'scroll', 'touchstart'].forEach((eventName) => {
    document.addEventListener(eventName, () => { lastActivity = Date.now(); }, { passive: true });
  });
  document.addEventListener('visibilitychange', () => {
    lastActivity = Date.now();
    lastTick = lastActivity;
  });
  window.setInterval(() => {
    const now = Date.now();
    if (document.visibilityState === 'visible' && now - lastActivity < 120000) {
      const elapsed = Math.max(0, Math.min(now - lastTick, 30000));
      const activeSeconds = safeRead('ielts-farmer-active-seconds', 0) + Math.floor(elapsed / 1000);
      saveLocal('ielts-farmer-active-seconds', activeSeconds);
      refreshProfile();
    }
    lastTick = now;
  }, 15000);
}

function showToast(message) {
  const toast = $('#toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

function navigateTo(page, updateHash = true) {
  const view = document.getElementById(`view-${page}`);
  if (!view) return;
  $$('.page-view').forEach((item) => {
    item.classList.toggle('is-active', item === view);
    item.hidden = item !== view;
  });
  $$('[data-nav]').forEach((button) => {
    const selected = button.dataset.nav === page;
    button.classList.toggle('active', selected);
    if (selected && button.classList.contains('nav-item')) button.setAttribute('aria-current', 'page');
    else button.removeAttribute('aria-current');
  });
  $('#page-crumb').textContent = pageNames[page] || 'Hôm nay';
  if (updateHash) history.replaceState(null, '', `#${page}`);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function setPracticeStage(stage) {
  const fullPracticeMode = stage === 'exercise' && activePracticeBook.startsWith('practice-');
  $('.app-shell').classList.toggle('full-practice-mode', fullPracticeMode);
  $('#practice-series-shelf').hidden = stage !== 'series';
  $('#practice-numbered-shelf').hidden = stage !== 'series';
  $('#skill-shelf').hidden = stage !== 'skills';
  $('#practice-workspace-panel').hidden = stage !== 'exercise';
  const focusTarget = { series: '#series-shelf-title', skills: '#skill-shelf-title', exercise: '#exercise-title' }[stage];
  $(focusTarget).focus({ preventScroll: true });
}

function updatePracticeSeries(book) {
  activePracticeBook = book.dataset.seriesBook;
  $$('[data-series-book]').forEach((button) => {
    const selected = button === book;
    button.classList.toggle('is-selected', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
  $('#active-series-volume').textContent = book.dataset.seriesVolume;
  $('#active-series-title').textContent = book.dataset.seriesTitle;
  $('#active-series-note').textContent = book.dataset.seriesNote;
  const volume = book.dataset.seriesVolume.split(' / ')[0];
  $('#workspace-series-title').textContent = book.classList.contains('practice-numbered-book')
    ? `${book.dataset.seriesTitle.toUpperCase()} · VOLUME ${volume}`
    : `VOLUME ${volume} · ${book.dataset.seriesTitle}`;
}

function initializePracticeBookTitles() {
  $$('.practice-numbered-book').forEach((book) => {
    const theme = book.dataset.seriesTitle;
    const volume = Number.parseInt(book.dataset.seriesVolume, 10);
    const title = `IELTS Practice ${volume}`;
    book.dataset.seriesTitle = title;
    $('.book-title', book).replaceChildren('IELTS', document.createElement('br'), `practice ${volume}`);
    $('.book-details > strong', book).textContent = title;
    $('.book-details > small', book).textContent = theme;
  });
}

function openPracticeSeries(book) {
  updatePracticeSeries(book);
  setPracticeStage('skills');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function getFullTestStart(test, segmentIndex) {
  return test.segments.slice(0, segmentIndex).reduce((total, segment) => total + segment.questions.length, 0);
}

function normalizeTestAnswer(value) {
  return value.toLowerCase().normalize('NFKC').replace(/[£$.,!?;:()]/g, ' ').replace(/\s+/g, ' ').trim();
}

function updateFullTestProgress(testKey) {
  const session = bookOneTestSessions[testKey];
  const answered = session.answers.filter((answer) => answer.trim()).length;
  $('#full-test-progress').textContent = `${answered} of 40 questions answered`;
  $('#full-test-feedback').textContent = session.finished
    ? 'Test submitted. Your answers are now locked; you can review the key.'
    : '';
  $('#full-test-result').hidden = !session.finished;
  $('#full-test-result').textContent = session.finished ? `Your score: ${session.score} / 40` : '';
  $('#finish-full-test').hidden = session.finished;
  $('#restart-full-test').hidden = !session.finished;
}

function renderBookOneFullTest(testKey) {
  const test = bookOneFullTests[testKey];
  const session = bookOneTestSessions[testKey];
  const segment = test.segments[session.segmentIndex];
  const start = getFullTestStart(test, session.segmentIndex);
  const navigation = $('#full-test-navigation');
  navigation.replaceChildren();
  test.segments.forEach((item, index) => {
    const firstQuestion = getFullTestStart(test, index) + 1;
    const answered = session.answers.slice(firstQuestion - 1, firstQuestion - 1 + item.questions.length).filter((answer) => answer.trim()).length;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'full-test-tab';
    button.dataset.segmentIndex = String(index);
    button.setAttribute('aria-current', String(index === session.segmentIndex));
    const label = document.createElement('strong');
    label.textContent = testKey === 'listening' ? `Section ${index + 1}` : `Passage ${index + 1}`;
    const count = document.createElement('small');
    count.textContent = `${answered}/${item.questions.length}`;
    button.append(label, count);
    navigation.append(button);
  });

  $('#book-material-title').textContent = segment.title;
  $('#exercise-instruction').textContent = segment.instruction;
  $('#exercise-source').textContent = testKey === 'listening'
    ? `${segment.title}\n\nUse the audio player to listen. The transcript is locked until you submit all 40 answers.`
    : segment.passage;

  const body = $('#book-material-body');
  body.replaceChildren();
  if (segment.questionExtra) {
    const extra = document.createElement('p');
    extra.className = 'full-test-extra';
    extra.textContent = segment.questionExtra;
    body.append(extra);
  }
  const questions = document.createElement('div');
  questions.className = 'full-test-questions';
  segment.questions.forEach((question, index) => {
    const questionNumber = start + index + 1;
    const row = document.createElement('label');
    row.className = 'full-test-question';
    const prompt = document.createElement('span');
    const number = document.createElement('b');
    number.textContent = `Q${questionNumber} `;
    prompt.append(number, document.createTextNode(question.prompt.replace(/^\d+\.\s*/, '')));
    const input = document.createElement('input');
    input.type = 'text';
    input.className = 'full-test-answer';
    input.dataset.answerIndex = String(questionNumber - 1);
    input.setAttribute('aria-label', `Question ${questionNumber} answer`);
    input.autocomplete = 'off';
    input.maxLength = 120;
    input.value = session.answers[questionNumber - 1];
    input.disabled = session.finished;
    row.append(prompt, input);
    questions.append(row);
  });
  body.append(questions);

  const answersReady = session.finished;
  $('#show-answer-key').hidden = !answersReady;
  $('#show-answer-key').textContent = 'Show answer key';
  $('#show-answer-key').setAttribute('aria-expanded', 'false');
  $('#book-material-answer-key').hidden = true;
  $('#book-material-answer-key').textContent = `Answer key · ${segment.title}\n\n${segment.questions.map((question, index) => `${start + index + 1}. ${question.answer}`).join('\n')}`;
  $('#show-transcript').hidden = !answersReady || testKey !== 'listening';
  $('#show-transcript').textContent = 'Show transcript';
  $('#show-transcript').setAttribute('aria-expanded', 'false');
  $('#book-material-transcript').hidden = true;
  $('#book-material-transcript').textContent = testKey === 'listening' ? segment.script : '';
  updateFullTestProgress(testKey);
}

function setExercise(exerciseId) {
  const baseExercise = exercises[exerciseId] || exercises.dictation;
  const contentKey = { dictation: 'listening', shadowing: 'speaking', paraphrase: 'reading', writing: 'writing' }[exerciseId];
  const prompt = practiceBookContent[activePracticeBook]?.[contentKey];
  const numberedBook = activePracticeBook.startsWith('practice-');
  const bookOneMaterial = activePracticeBook === 'practice-01' ? bookOneMaterials[exerciseId] : null;
  const fullTestKey = activePracticeBook === 'practice-01' ? ({ dictation: 'listening', paraphrase: 'reading' }[exerciseId]) : null;
  const fullTest = fullTestKey ? bookOneFullTests[fullTestKey] : null;
  const fullTestSession = fullTestKey ? bookOneTestSessions[fullTestKey] : null;
  const fullTestSegment = fullTest ? fullTest.segments[fullTestSession.segmentIndex] : null;
  const exercise = bookOneMaterial ? { ...bookOneMaterial } : prompt
    ? { ...baseExercise, prompt, source: exerciseId === 'dictation' ? '' : prompt }
    : { ...baseExercise };
  if (numberedBook && bookOneMaterial) {
    if (exerciseId === 'dictation') {
      exercise.source = exercise.prompt;
      exercise.materialTitle = 'Questions 1–6';
      exercise.transcript = '';
    } else if (exerciseId === 'paraphrase') {
      const [passage, questions] = exercise.material.split('\n\nQUESTIONS 1–6\n');
      exercise.source = passage;
      exercise.material = `QUESTIONS 1–6\n${questions}`;
      exercise.materialTitle = 'Questions 1–6';
      exercise.transcript = '';
    } else if (exerciseId === 'writing') {
      exercise.source = exercise.material;
      exercise.material = 'Choose one task from the left panel. Plan your response, then write it below.';
      exercise.materialTitle = 'Your response';
    } else if (exerciseId === 'shadowing') {
      exercise.source = exercise.material;
      exercise.material = 'Answer each part aloud. Use this space for brief notes or a transcript.';
      exercise.materialTitle = 'Your response';
    }
  } else if (numberedBook && prompt) {
    exercise.source = prompt;
  }
  if (fullTest) {
    exercise.category = fullTestKey === 'listening' ? 'LISTENING · FULL TEST' : 'READING · FULL TEST';
    exercise.title = fullTestKey === 'listening' ? 'Listening · Sections 1–4' : 'Reading · Passages 1–3';
    exercise.duration = `${fullTest.duration} · 40 questions`;
    exercise.instruction = fullTestSegment.instruction;
    exercise.materialTitle = fullTestSegment.title;
    exercise.material = '';
    exercise.prompt = fullTestKey === 'listening' ? fullTestSegment.script : '';
    exercise.source = fullTestKey === 'listening'
      ? `${fullTestSegment.title}\n\nUse the audio player to listen. The transcript is locked until you submit all 40 answers.`
      : fullTestSegment.passage;
  }
  currentExercise = exercise;
  activeExercise = exerciseId;
  $('#exercise-category').textContent = exercise.category;
  $('#exercise-title').textContent = exercise.title;
  $('#exercise-duration').textContent = exercise.duration;
  $('#workspace-title').textContent = numberedBook
    ? `IELTS Practice ${Number.parseInt(activePracticeBook.slice(-2), 10)}`
    : 'Bài luyện hôm nay';
  $('.practice-workspace-heading .eyebrow').firstChild.textContent = numberedBook
    ? 'IELTS CORNER · FULL PRACTICE '
    : 'YOUR OPEN BOOK ';
  $('#exercise-instruction').textContent = bookOneMaterial || fullTest ? exercise.instruction : exerciseId === 'shadowing'
    ? 'Listen once, then repeat the sentence with the same rhythm, word stress and connected speech.'
    : exerciseId === 'paraphrase'
      ? 'Rewrite the sentence using a different structure while preserving its central meaning and degree of certainty.'
      : exercise.instruction;
  $('#answer-label').textContent = exercise.inputLabel;
  $('#practice-answer').placeholder = exercise.placeholder;
  $('#practice-answer').rows = ['writing', 'paraphrase', 'speaking'].includes(exercise.mode) ? 6 : 3;
  $('#practice-answer').value = '';
  $('#practice-feedback').hidden = true;
  $('#show-hint').textContent = 'Hiện gợi ý';
  $('#show-hint').dataset.shown = 'false';
  $('#practice-answer').dataset.hint = exerciseId === 'shadowing'
    ? 'Listen for thought groups, then mirror the rhythm and connected speech.'
    : exerciseId === 'paraphrase'
      ? 'Keep the key idea and level of certainty, but change the sentence structure.'
      : exercise.hint;
  const footerTips = {
    dictation: 'listen for meaning first, then check word endings.',
    shadowing: 'copy the thought groups and stress, not only the speed.',
    chunks: 'read each phrase as one unit of meaning.',
    collocations: 'notice which words naturally appear together.',
    paraphrase: 'keep the original meaning while changing the structure.',
    writing: 'state your position, then support it with one clear reason.'
  };
  $('#exercise-footer-tip').textContent = exercise.footerTip || footerTips[exerciseId] || footerTips.dictation;
  const source = $('#exercise-source');
  source.hidden = !exercise.source;
  source.textContent = exercise.source;
  const referenceLabels = { dictation: 'AUDIOSCRIPT', shadowing: 'SPEAKING QUESTIONS', paraphrase: 'READING PASSAGE', writing: 'WRITING TASKS' };
  source.dataset.panelLabel = fullTestKey === 'listening' ? 'LISTENING AUDIO · SCRIPT LOCKED' : numberedBook ? referenceLabels[exerciseId] || 'PRACTICE PROMPT' : '';
  const material = $('#book-material');
  material.hidden = !bookOneMaterial && !fullTest;
  $('#book-material-title').textContent = exercise.materialTitle || '';
  $('#book-material-body').textContent = exercise.material || '';
  $('#full-test-navigation').hidden = !fullTest;
  $('#full-test-controls').hidden = !fullTest;
  $('.answer-area').hidden = Boolean(fullTest);
  const transcriptButton = $('#show-transcript');
  const answerKeyButton = $('#show-answer-key');
  const transcript = $('#book-material-transcript');
  const answerKey = $('#book-material-answer-key');
  transcriptButton.hidden = fullTest ? !fullTestSession.finished || fullTestKey !== 'listening' : !exercise.transcript;
  answerKeyButton.hidden = fullTest ? !fullTestSession.finished : !exercise.answerKey;
  transcriptButton.textContent = 'Show transcript';
  answerKeyButton.textContent = 'Show answer key';
  transcriptButton.setAttribute('aria-expanded', 'false');
  answerKeyButton.setAttribute('aria-expanded', 'false');
  transcript.hidden = true;
  answerKey.hidden = true;
  transcript.textContent = exercise.transcript || '';
  answerKey.textContent = exercise.answerKey || '';
  $('.listen-player').hidden = fullTest ? fullTestKey !== 'listening' : Boolean(bookOneMaterial && exercise.mode !== 'dictation');
  $('.exercise-workspace').dataset.exercise = exerciseId;
  $('.player-topline span:first-child').textContent = bookOneMaterial && exercise.mode === 'dictation'
    ? 'ORIGINAL SCRIPT · SYNTHESISED AUDIO'
    : exercise.mode === 'writing' || exercise.mode === 'paraphrase' ? 'CÂU HỎI LUYỆN TẬP · NỘI DUNG GỐC' : 'CÂU MẪU · GIỌNG TỔNG HỢP';
  if (fullTest) renderBookOneFullTest(fullTestKey);
  $$('.exercise-tab').forEach((button) => {
    const selected = button.dataset.exercise === exerciseId;
    button.classList.toggle('active', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
  const skillByExercise = { dictation: 'listening', chunks: 'listening', shadowing: 'speaking', paraphrase: 'reading', writing: 'writing' };
  const exerciseNames = { dictation: 'Dictation', shadowing: 'Shadowing', chunks: 'Chunk practice', collocations: 'Collocations', paraphrase: 'Deep reading', writing: 'Task 2' };
  const selectedSkill = skillByExercise[exerciseId];
  $$('[data-practice-skill]').forEach((button) => {
    const selected = button.dataset.practiceSkill === selectedSkill;
    button.setAttribute('aria-pressed', String(selected));
    button.classList.toggle('is-selected', selected);
  });
  const skillLabel = selectedSkill ? $('[data-practice-skill="' + selectedSkill + '"]').dataset.skillLabel : 'Vocabulary';
  const exerciseName = exercise.exerciseName || exerciseNames[exerciseId] || 'Practice';
  $('#practice-active-tag').textContent = fullTestKey
    ? `${skillLabel} · Full test`
    : `${skillLabel} · ${exerciseName}`;
  $('#skill-selection-note').textContent = selectedSkill
    ? `${skillLabel} · ${exerciseName} is open. Pick another book whenever you like.`
    : `${exerciseName} is open. Pick a skill book to switch back.`;
  stopSpeech();
}

function openPractice(exerciseId) {
  navigateTo('practice');
  const selectedSeries = $('.series-book.is-selected') || $('[data-series-book="everyday"]');
  updatePracticeSeries(selectedSeries);
  setPracticeStage('exercise');
  setExercise(exerciseId);
  $('.practice-workspace-panel').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function normalizeAnswer(value) {
  return value.toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9\s']/g, ' ').replace(/\s+/g, ' ').trim();
}

function showFeedback(message, isError = false) {
  const feedback = $('#practice-feedback');
  feedback.textContent = message;
  feedback.classList.toggle('is-error', isError);
  feedback.hidden = false;
}

function checkAnswer() {
  const answer = $('#practice-answer').value.trim();
  if (!answer) {
    showFeedback('Nhập câu trả lời trước nhé. Bạn có thể nghe lại hoặc xem gợi ý.', true);
    $('#practice-answer').focus();
    return;
  }
  const expected = currentExercise.prompt;
  const entered = normalizeAnswer(answer);
  const target = normalizeAnswer(expected);
  const completed = safeRead('ielts-farmer-completed', []);
  const isClose = entered === target || (activeExercise === 'collocations' && entered.includes('play a vital role')) || (activeExercise === 'chunks' && entered.includes('been meaning to')) || (activeExercise === 'shadowing' && entered.length >= target.length * 0.75);
  if (currentExercise.reviewOnly) {
    showFeedback('Your response is saved for self-review. Reveal the answer key when you are ready; this exercise is not automatically scored.');
  } else if (currentExercise.mode === 'speaking') {
    const words = answer.split(/\s+/).filter(Boolean).length;
    showFeedback(`${words} words saved as speaking notes. Review fluency, clear examples and how fully you answered each part. No band score is generated.`);
  } else if (activeExercise === 'writing') {
    const words = answer.split(/\s+/).filter(Boolean).length;
    const hasPosition = /\b(i agree|i disagree|i believe|in my view|in my opinion|i partly agree|i strongly agree|i do not agree)\b/i.test(answer);
    if (words < 25) {
      showFeedback(`Bản nháp có ${words} từ. Hãy phát triển thành một luận điểm hoàn chỉnh và thêm lý do cụ thể.`, true);
      return;
    }
    if (activePracticeBook === 'practice-01') {
      showFeedback(`${words} words saved. Check the selected task: Task 1 needs an overview and comparisons; Task 2 needs a clear position and supported reasons.`);
    } else {
      showFeedback(`${words} từ đã được lưu. ${hasPosition ? 'Bạn đã nêu lập trường; hãy kiểm tra xem lý do có hỗ trợ trực tiếp cho lập trường đó không.' : 'Hãy nêu rõ mức độ đồng ý trong câu đầu, rồi giải thích lý do bằng một ví dụ cụ thể.'}`);
    }
  } else if (activeExercise === 'paraphrase') {
    if (entered.length < 18) {
      showFeedback('Hãy viết lại thành một câu đầy đủ, giữ nguyên ý chính của câu nguồn.', true);
      return;
    }
    showFeedback('Câu đã được lưu để tự xem lại. So sánh với câu nguồn: ý chính và mức độ chắc chắn có còn nguyên không?');
  } else if (isClose) {
    showFeedback('Khớp với câu mẫu. Lần tiếp theo, thử chú ý thêm các âm cuối và nhịp nối giữa cụm.');
  } else {
    showFeedback('Chưa khớp hoàn toàn. So sánh từng cụm với gợi ý rồi thử lại. Câu trả lời vẫn được giữ trong ô nhập.');
    return;
  }
  if (!completed.includes(activeExercise)) {
    completed.push(activeExercise);
    saveLocal('ielts-farmer-completed', completed);
  }
  submitAttempt(activeExercise, answer);
}

function submitAttempt(exerciseId, answer) {
  fetch('/api/attempts', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ taskId: exerciseId, answer, status: 'complete' })
  }).catch(() => {});
}

function playSample() {
  const exercise = currentExercise;
  const status = $('#playback-status');
  const track = $('.player-track');
  if (!('speechSynthesis' in window)) {
    status.textContent = 'Trình duyệt chưa hỗ trợ phát giọng';
    showToast('Bạn có thể đọc câu mẫu hiển thị ở phần gợi ý.');
    return;
  }
  if (window.speechSynthesis.speaking) {
    stopSpeech();
    return;
  }
  const utterance = new SpeechSynthesisUtterance(exercise.prompt);
  utterance.lang = 'en-US';
  utterance.rate = activeSpeed;
  utterance.onstart = () => {
    status.textContent = 'Đang phát';
    track.classList.add('is-playing');
    $('#play-sample').textContent = 'Ⅱ';
  };
  utterance.onend = () => {
    status.textContent = 'Đã phát xong';
    track.classList.remove('is-playing');
    $('#play-sample').textContent = '▶';
  };
  utterance.onerror = () => {
    status.textContent = 'Không phát được';
    track.classList.remove('is-playing');
    $('#play-sample').textContent = '▶';
  };
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utterance);
  status.textContent = 'Đang chuẩn bị';
}

function stopSpeech() {
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  const status = $('#playback-status');
  if (status) status.textContent = 'Sẵn sàng';
  $('.player-track')?.classList.remove('is-playing');
  const playButton = $('#play-sample');
  if (playButton) playButton.textContent = '▶';
}

function applyTheme(theme) {
  const supported = ['field', 'night', 'clay'].includes(theme) ? theme : 'field';
  document.body.dataset.theme = supported;
  $$('.theme-choice').forEach((button) => {
    const selected = button.dataset.themeChoice === supported;
    button.classList.toggle('selected', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
  localStorage.setItem('ielts-farmer-theme', supported);
}

function setMotion(enabled) {
  document.body.classList.toggle('motion-off', !enabled);
  const button = $('#motion-setting');
  button.classList.toggle('is-on', enabled);
  button.setAttribute('aria-checked', String(enabled));
  localStorage.setItem('ielts-farmer-motion', String(enabled));
}

function setLearnerMode(isKids) {
  document.body.dataset.learnerMode = isKids ? 'kids' : 'focus';
  const button = $('#kids-mode-toggle');
  button.classList.toggle('is-on', isKids);
  button.setAttribute('aria-checked', String(isKids));
  localStorage.setItem('ielts-farmer-kids-mode', String(isKids));
}

function openPlannerModal(day) {
  const dayInput = $('#new-session-day');
  if (day) dayInput.value = day;
  const modal = $('#planner-modal');
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  $('#new-session-title').focus();
}

function createCalendarTask(title, day, duration) {
  const dayPanel = $$('.calendar-day').find((item) => $('.day-name', item)?.textContent.toLowerCase() === day.toLowerCase());
  if (!dayPanel) return false;
  $('.empty-slot', dayPanel)?.remove();
  const task = document.createElement('article');
  task.className = 'calendar-task task-listening';
  const when = document.createElement('small');
  when.textContent = `19:00 · ${duration}`;
  const name = document.createElement('b');
  name.textContent = title;
  const skill = document.createElement('span');
  skill.textContent = 'Tự chọn';
  task.append(when, name, skill);
  const addButton = $('.add-inline', dayPanel);
  dayPanel.insertBefore(task, addButton);
  return true;
}

function addPlannerSession(title, day, duration) {
  const sessions = safeRead('ielts-farmer-sessions', []);
  const session = { id: `session-${Date.now()}`, title, day, duration };
  if (!createCalendarTask(title, day, duration)) {
    showToast('Không tìm thấy ngày để thêm buổi học.');
    return;
  }
  sessions.push(session);
  saveLocal('ielts-farmer-sessions', sessions);
  const count = 4 + sessions.length;
  $('#planner-session-count').textContent = `${count} / 5 buổi`;
  $('#planner-summary-progress').style.width = `${Math.min(100, count / 5 * 100)}%`;
  const minutes = Number.parseInt($('#planner-minutes').textContent, 10) + Number.parseInt(duration, 10);
  $('#planner-minutes').textContent = String(minutes);
  $('#planner-modal').classList.remove('open');
  $('#planner-modal').setAttribute('aria-hidden', 'true');
  showToast(`Đã thêm “${title}” vào ${day}.`);
}

function restorePlannerSessions() {
  const sessions = safeRead('ielts-farmer-sessions', []);
  sessions.forEach((session) => createCalendarTask(session.title, session.day, session.duration));
  if (sessions.length) {
    const count = Math.min(5, 4 + sessions.length);
    $('#planner-session-count').textContent = `${count} / 5 buổi`;
    $('#planner-summary-progress').style.width = `${count / 5 * 100}%`;
    const minutes = 95 + sessions.reduce((sum, session) => sum + Number.parseInt(session.duration, 10), 0);
    $('#planner-minutes').textContent = String(minutes);
  }
}

function syncState() {
  applyTheme(localStorage.getItem('ielts-farmer-theme') || 'field');
  const motionValue = localStorage.getItem('ielts-farmer-motion');
  setMotion(motionValue !== 'false');
  setLearnerMode(localStorage.getItem('ielts-farmer-kids-mode') === 'true');
  restorePlannerSessions();
  const goalBand = localStorage.getItem('ielts-farmer-goal-band');
  const studyTime = localStorage.getItem('ielts-farmer-study-time');
  if (goalBand) $('#goal-band').value = goalBand;
  if (studyTime) $('#study-time').value = studyTime;
  addWritingExerciseTab();
  initializeMiniMock();
  const pageFromHash = location.hash.slice(1);
  if (pageNames[pageFromHash]) navigateTo(pageFromHash, false);
}

function addWritingExerciseTab() {
  const menu = $('.exercise-menu');
  if (!menu || $('[data-exercise="writing"]', menu)) return;
  const button = document.createElement('button');
  button.className = 'exercise-tab';
  button.type = 'button';
  button.dataset.exercise = 'writing';
  button.setAttribute('aria-pressed', 'false');
  button.innerHTML = '<span class="exercise-icon icon-writing">✎</span><span><strong>Writing</strong><small>Viết luận điểm và lý do</small></span><b>→</b>';
  button.addEventListener('click', () => setExercise('writing'));
  menu.append(button);
  const practiceCount = $('.practice-count strong');
  if (practiceCount) practiceCount.textContent = '06';
}

const miniMockQuestions = [
  { question: 'Why have some local councils changed the way their libraries operate?', options: ['To respond to different community needs', 'To remove all printed books', 'To reduce the number of study areas', 'To replace library staff with technology'], correct: 0, reason: 'The passage says services have been adapted as community needs have changed.' },
  { question: 'Why are quiet study spaces still important?', options: ['They are cheaper to build', 'Some students do not have a suitable place to study at home', 'They are used only for group projects', 'They make digital services unnecessary'], correct: 1, reason: 'The passage explains that not every student has a quiet place at home.' },
  { question: 'In the passage, “digital support” refers to:', options: ['Help using online services and devices', 'A ban on printed materials', 'A list of popular books', 'A type of examination'], correct: 0, reason: 'The passage describes staff helping people use devices and online services.' },
  { question: 'What is the main idea of the passage?', options: ['Libraries are no longer useful', 'Libraries are changing while continuing to serve communities', 'Students should study only at home', 'Digital tools have replaced every library service'], correct: 1, reason: 'The passage presents libraries as adapting their services while staying relevant.' }
];

function initializeMiniMock() {
  const view = $('#view-mock');
  if (!view || $('#mini-mock', view)) return;
  const section = document.createElement('section');
  section.className = 'mini-mock';
  section.id = 'mini-mock';
  section.innerHTML = '<div class="section-heading"><div><p class="eyebrow">BÀI THI THỬ NGẮN · NỘI DUNG TỰ BIÊN SOẠN</p><h2>Đọc hiểu trong 6 phút</h2></div><span class="mock-timer-note">4 câu · có giải thích</span></div><div class="mock-intro" id="mock-intro"><p>Đọc đoạn văn ngắn về thư viện cộng đồng, sau đó trả lời 4 câu hỏi. Kết quả chỉ phản ánh bài luyện này, không dự đoán band.</p><button type="button" class="primary-button" id="start-mini-mock">Bắt đầu mini mock <b>→</b></button></div><div class="mock-test" id="mock-test" hidden><div class="mock-test-head"><span id="mock-question-count">CÂU 1 / 4</span><span class="mock-clock" id="mock-clock">06:00</span></div><p class="mock-passage">Many public libraries have changed their services in recent years. Alongside books and newspapers, visitors may now find language groups, computer access and help using online services. Quiet study areas remain important, particularly for students who do not have a suitable place to work at home. Libraries therefore continue to serve a broad community, even as the way people use them changes.</p><h3 id="mock-question-title"></h3><fieldset class="mock-options" id="mock-options"><legend class="sr-only">Chọn một đáp án</legend></fieldset><div class="mock-test-controls"><button type="button" class="text-link" id="mock-prev">← Câu trước</button><button type="button" class="primary-button" id="mock-next">Câu tiếp theo <b>→</b></button></div></div><div class="mock-result" id="mock-result" hidden aria-live="polite"></div>';
  $('.mock-grid', view).after(section);
  let questionIndex = 0;
  let selectedAnswers = [];
  let timerId = null;
  let secondsLeft = 360;
  const intro = $('#mock-intro', section);
  const test = $('#mock-test', section);
  const result = $('#mock-result', section);
  const clock = $('#mock-clock', section);

  function drawQuestion() {
    const item = miniMockQuestions[questionIndex];
    $('#mock-question-count', section).textContent = `CÂU ${questionIndex + 1} / ${miniMockQuestions.length}`;
    $('#mock-question-title', section).textContent = item.question;
    const options = $('#mock-options', section);
    options.replaceChildren();
    item.options.forEach((label, index) => {
      const optionLabel = document.createElement('label');
      optionLabel.className = 'mock-option';
      const input = document.createElement('input');
      input.type = 'radio';
      input.name = 'mock-choice';
      input.value = String(index);
      input.checked = selectedAnswers[questionIndex] === index;
      const text = document.createElement('span');
      text.textContent = label;
      optionLabel.append(input, text);
      input.addEventListener('change', () => { selectedAnswers[questionIndex] = index; });
      options.append(optionLabel);
    });
    $('#mock-prev', section).disabled = questionIndex === 0;
    $('#mock-next', section).textContent = questionIndex === miniMockQuestions.length - 1 ? 'Nộp bài →' : 'Câu tiếp theo →';
  }

  function finishMock() {
    clearInterval(timerId);
    const correct = miniMockQuestions.filter((question, index) => selectedAnswers[index] === question.correct).length;
    test.hidden = true;
    result.hidden = false;
    result.replaceChildren();
    const heading = document.createElement('h3');
    heading.textContent = `Bạn trả lời đúng ${correct} / ${miniMockQuestions.length} câu`;
    const summary = document.createElement('p');
    summary.textContent = 'Đây là kết quả của bài luyện ngắn, không quy đổi thành band IELTS.';
    result.append(heading, summary);
    miniMockQuestions.forEach((question, index) => {
      const detail = document.createElement('div');
      detail.className = 'mock-answer-review';
      const title = document.createElement('strong');
      title.textContent = `${index + 1}. ${question.question}`;
      const explanation = document.createElement('p');
      explanation.textContent = `${selectedAnswers[index] === question.correct ? 'Đúng.' : `Đáp án: ${question.options[question.correct]}.`} ${question.reason}`;
      detail.append(title, explanation);
      result.append(detail);
    });
    const retry = document.createElement('button');
    retry.className = 'primary-button';
    retry.type = 'button';
    retry.textContent = 'Làm lại bài này →';
    retry.addEventListener('click', resetMock);
    result.append(retry);
  }

  function resetMock() {
    clearInterval(timerId);
    timerId = null;
    secondsLeft = 360;
    selectedAnswers = [];
    questionIndex = 0;
    clock.textContent = '06:00';
    result.hidden = true;
    intro.hidden = false;
    test.hidden = true;
  }

  $('#start-mini-mock', section).addEventListener('click', () => {
    intro.hidden = true;
    result.hidden = true;
    test.hidden = false;
    drawQuestion();
    timerId = setInterval(() => {
      secondsLeft -= 1;
      clock.textContent = `${String(Math.floor(secondsLeft / 60)).padStart(2, '0')}:${String(secondsLeft % 60).padStart(2, '0')}`;
      if (secondsLeft <= 0) finishMock();
    }, 1000);
  });
  $('#mock-prev', section).addEventListener('click', () => { if (questionIndex > 0) { questionIndex -= 1; drawQuestion(); } });
  $('#mock-next', section).addEventListener('click', () => {
    if (questionIndex < miniMockQuestions.length - 1) { questionIndex += 1; drawQuestion(); }
    else finishMock();
  });
}

$$('[data-nav]').forEach((button) => button.addEventListener('click', () => {
  if (button.dataset.nav === 'practice') setPracticeStage('series');
  navigateTo(button.dataset.nav);
}));
initializePracticeBookTitles();
const sidebarToggle = $('.sidebar-toggle');
sidebarToggle.addEventListener('click', () => {
  const expanded = sidebarToggle.getAttribute('aria-expanded') !== 'true';
  sidebarToggle.setAttribute('aria-expanded', String(expanded));
  sidebarToggle.setAttribute('aria-label', `${expanded ? 'Thu gọn' : 'Mở rộng'} thanh điều hướng`);
  sidebarToggle.title = `${expanded ? 'Thu gọn' : 'Mở rộng'} thanh điều hướng`;
  $('.app-shell').classList.toggle('sidebar-expanded', expanded);
});
$$('[data-open-practice]').forEach((button) => button.addEventListener('click', () => openPractice(button.dataset.openPractice)));
$$('.exercise-tab').forEach((button) => button.addEventListener('click', () => setExercise(button.dataset.exercise)));
$$('[data-series-book]').forEach((button) => button.addEventListener('click', () => openPracticeSeries(button)));
$$('[data-back-to-series]').forEach((button) => button.addEventListener('click', () => {
  setPracticeStage('series');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}));
$$('[data-back-to-skills]').forEach((button) => button.addEventListener('click', () => {
  setPracticeStage('skills');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}));
$$('[data-practice-skill]').forEach((button) => button.addEventListener('click', () => {
  setExercise(button.dataset.exercise);
  setPracticeStage('exercise');
  if ($('.app-shell').classList.contains('full-practice-mode')) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } else {
    $('.exercise-workspace').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}));
$$('[data-toast]').forEach((button) => button.addEventListener('click', () => showToast(button.dataset.toast)));
$$('[data-speed]').forEach((button) => button.addEventListener('click', () => {
  activeSpeed = Number(button.dataset.speed);
  $$('[data-speed]').forEach((item) => item.classList.toggle('selected', item === button));
  showToast(`Tốc độ phát ${button.textContent}`);
}));

$('#play-sample').addEventListener('click', playSample);
$('#check-answer').addEventListener('click', checkAnswer);
$('#book-material-body').addEventListener('input', (event) => {
  const input = event.target.closest('.full-test-answer');
  const testKey = activePracticeBook === 'practice-01' ? ({ dictation: 'listening', paraphrase: 'reading' }[activeExercise]) : null;
  if (!input || !testKey) return;
  const session = bookOneTestSessions[testKey];
  session.answers[Number(input.dataset.answerIndex)] = input.value;
  updateFullTestProgress(testKey);
  const test = bookOneFullTests[testKey];
  $$('.full-test-tab', $('#full-test-navigation')).forEach((button, index) => {
    const firstQuestion = getFullTestStart(test, index);
    const count = session.answers.slice(firstQuestion, firstQuestion + test.segments[index].questions.length).filter((answer) => answer.trim()).length;
    $('small', button).textContent = `${count}/${test.segments[index].questions.length}`;
  });
});
$('#full-test-navigation').addEventListener('click', (event) => {
  const button = event.target.closest('.full-test-tab');
  if (!button) return;
  const testKey = activePracticeBook === 'practice-01' ? ({ dictation: 'listening', paraphrase: 'reading' }[activeExercise]) : null;
  if (!testKey) return;
  stopSpeech();
  bookOneTestSessions[testKey].segmentIndex = Number(button.dataset.segmentIndex);
  setExercise(activeExercise);
});
$('#finish-full-test').addEventListener('click', () => {
  const testKey = activePracticeBook === 'practice-01' ? ({ dictation: 'listening', paraphrase: 'reading' }[activeExercise]) : null;
  if (!testKey) return;
  const test = bookOneFullTests[testKey];
  const session = bookOneTestSessions[testKey];
  const missingIndex = session.answers.findIndex((answer) => !answer.trim());
  if (missingIndex !== -1) {
    const segmentIndex = test.segments.findIndex((segment, index) => {
      const start = getFullTestStart(test, index);
      return missingIndex >= start && missingIndex < start + segment.questions.length;
    });
    session.segmentIndex = segmentIndex;
    setExercise(activeExercise);
    $('#full-test-feedback').textContent = `Answer every question before submitting. Question ${missingIndex + 1} is still blank.`;
    $(`[data-answer-index="${missingIndex}"]`, $('#book-material-body')).focus();
    return;
  }
  session.score = test.segments.reduce((score, segment, segmentIndex) => {
    const start = getFullTestStart(test, segmentIndex);
    return score + segment.questions.filter((question, index) => normalizeTestAnswer(session.answers[start + index]) === normalizeTestAnswer(question.answer)).length;
  }, 0);
  session.finished = true;
  const storedTestRecords = safeRead('ielts-farmer-test-records', []);
  const testRecords = Array.isArray(storedTestRecords) ? storedTestRecords : [];
  testRecords.push({ testId: testKey, score: session.score, total: 40, completedAt: new Date().toISOString() });
  saveLocal('ielts-farmer-test-records', testRecords);
  updateHomeProfile();
  setExercise(activeExercise);
});
$('#restart-full-test').addEventListener('click', () => {
  const testKey = activePracticeBook === 'practice-01' ? ({ dictation: 'listening', paraphrase: 'reading' }[activeExercise]) : null;
  if (!testKey) return;
  bookOneTestSessions[testKey] = { segmentIndex: 0, answers: Array(40).fill(''), finished: false, score: 0 };
  setExercise(activeExercise);
});
$('#show-transcript').addEventListener('click', (event) => {
  const button = event.currentTarget;
  const transcript = $('#book-material-transcript');
  const expanded = button.getAttribute('aria-expanded') !== 'true';
  transcript.hidden = !expanded;
  button.setAttribute('aria-expanded', String(expanded));
  button.textContent = expanded ? 'Hide transcript' : 'Show transcript';
});
$('#show-answer-key').addEventListener('click', (event) => {
  const button = event.currentTarget;
  const answerKey = $('#book-material-answer-key');
  const expanded = button.getAttribute('aria-expanded') !== 'true';
  answerKey.hidden = !expanded;
  button.setAttribute('aria-expanded', String(expanded));
  button.textContent = expanded ? 'Hide answer key' : 'Show answer key';
});
$('#show-hint').addEventListener('click', (event) => {
  const feedback = $('#practice-feedback');
  const hint = $('#practice-answer').dataset.hint;
  const isShown = event.currentTarget.dataset.shown === 'true';
  if (isShown) {
    event.currentTarget.dataset.shown = 'false';
    event.currentTarget.textContent = 'Hiện gợi ý';
    feedback.hidden = true;
  } else {
    event.currentTarget.dataset.shown = 'true';
    event.currentTarget.textContent = 'Ẩn gợi ý';
    showFeedback(`Gợi ý: ${hint}`);
  }
});

$('#add-study-session').addEventListener('click', () => openPlannerModal());
$$('[data-add-day]').forEach((button) => button.addEventListener('click', () => openPlannerModal(button.dataset.addDay)));
$('#save-session').addEventListener('click', () => {
  const title = $('#new-session-title').value.trim();
  if (!title) {
    $('#new-session-title').focus();
    showToast('Nhập tên buổi học trước nhé.');
    return;
  }
  addPlannerSession(title, $('#new-session-day').value, $('#new-session-duration').value);
});

$$('[data-close-modal]').forEach((button) => button.addEventListener('click', () => {
  const modal = button.closest('.modal-backdrop');
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
}));
$('#planner-modal').addEventListener('click', (event) => {
  if (event.target !== event.currentTarget) return;
  event.currentTarget.classList.remove('open');
  event.currentTarget.setAttribute('aria-hidden', 'true');
});

$$('[data-theme-choice]').forEach((button) => button.addEventListener('click', () => applyTheme(button.dataset.themeChoice)));
$('#motion-setting').addEventListener('click', () => setMotion(!document.body.classList.contains('motion-off')));
$('#kids-mode-toggle').addEventListener('click', () => setLearnerMode(document.body.dataset.learnerMode !== 'kids'));
$('#save-settings').addEventListener('click', () => {
  localStorage.setItem('ielts-farmer-goal-band', $('#goal-band').value);
  localStorage.setItem('ielts-farmer-study-time', $('#study-time').value);
  updateHomeProfile();
  showToast('Đã lưu mục tiêu và nhịp học trên thiết bị này.');
});

$$('[data-explain-mission]').forEach((button) => button.addEventListener('click', () => {
  const reason = $('#mission-reason');
  const isHidden = reason.hidden;
  reason.hidden = !isHidden;
  button.textContent = isHidden ? 'Ẩn lý do' : 'Xem vì sao?';
}));

let activePracticeFilter = 'all';
const homeSearch = $('#home-search');
const libraryCards = $$('.library-card');

function filterLibrary() {
  const query = homeSearch.value.trim().toLocaleLowerCase('vi');
  let visibleCount = 0;
  libraryCards.forEach((card) => {
    const matchesFilter = activePracticeFilter === 'all' || card.dataset.skill === activePracticeFilter;
    const matchesQuery = card.textContent.toLocaleLowerCase('vi').includes(query);
    card.hidden = !matchesFilter || !matchesQuery;
    if (!card.hidden) visibleCount += 1;
  });
  $('#search-empty').hidden = visibleCount > 0;
}

homeSearch.addEventListener('input', filterLibrary);
$$('[data-practice-filter]').forEach((button) => button.addEventListener('click', () => {
  activePracticeFilter = button.dataset.practiceFilter;
  $$('[data-practice-filter]').forEach((item) => {
    const selected = item === button;
    item.classList.toggle('active', selected);
    item.setAttribute('aria-pressed', String(selected));
  });
  filterLibrary();
}));

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    const modal = $('#planner-modal');
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  }
  if (event.key === '/' && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
    event.preventDefault();
    homeSearch.focus();
  }
});

syncState();
updateHomeProfile();
trackActiveStudyTime();
setExercise('dictation');
fetch('/api/today').catch(() => null);

(function () {
  var switcher = document.querySelector(".language-switch");
  if (!switcher) return;
  var buttons = Array.prototype.slice.call(switcher.querySelectorAll("button[data-language]"));
  var translations = {
    "Huy hiệu":"Badges", "Chuỗi 6 ngày":"6-day streak", "Tai thính 81%":"Sharp ears 81%", "Tăng 0.5 band":"Up 0.5 band", "Đã đạt":"Earned", "Chưa mở":"Locked", "Bản đồ hiện tại":"Current scores", "Bài chẩn đoán đầu":"First diagnostic",
    "HÀNH TRÌNH CỦA MINH ANH":"MINH ANH'S LEARNING JOURNEY", "Minh Anh, bạn đang tiến gần mục tiêu":"Minh Anh, you're getting closer to your target of", "Mục tiêu 6.5":"Target 6.5", "Bước tiếp theo của bạn":"Your next step", "Writing hiện là kỹ năng cần ưu tiên nhất trong bản đồ này.":"Writing is the skill to focus on next, based on this score map.", "Luyện Writing":"Practise Writing",
    "Đề đã làm":"Tests taken", "Giờ hoạt động":"Active hours", "Mình đang xây thói quen luyện đều để chạm mục tiêu IELTS.":"I'm building a steady study habit, one practice at a time.",
    "Band hiện tại":"Current band", "HỒ SƠ HỌC TẬP":"LEARNER PROFILE", "IELTS Academic":"IELTS Academic", "NHỊP HỌC CỦA BẠN":"YOUR STUDY STREAK", "ngày":"days", "Ngày học được đánh dấu":"Study days are marked", "Hồ sơ và nhịp học của Minh Anh":"Minh Anh's profile and study streak",
    "Không gian học":"Study space", "Hôm nay":"Today", "Phòng luyện tập":"Practice room", "Tiến bộ":"Progress", "Lịch học":"Study plan", "Thi thử":"Mock test", "Giao diện & hồ sơ":"Appearance & profile", "KHU HỌC TẬP":"LEARNING SPACE", "TỰ HỌC IELTS CÓ HỆ THỐNG":"A structured IELTS self-study space", "ngày học":"day streak",
    "BỘ SƯU TẬP IELTS":"IELTS COLLECTION", "Tìm đúng bài, học đúng nhịp":"Find the right practice, at your pace", "Lịch của tôi":"My schedule", "Tất cả":"All", "◖ Nghe":"◖ Listening", "▤ Đọc":"▤ Reading", "✎ Viết":"✎ Writing", "◉ Nói":"◉ Speaking", "GỢI Ý ĐỂ BẮT ĐẦU":"A PLACE TO START", "Bài luyện nổi bật":"Featured practice", "Xem toàn bộ":"View all", "Săn tìm âm cuối":"Catch the final sounds", "8 câu ngắn · độ khó vừa":"8 short questions · intermediate", "Giữ ý, đổi cách nói":"Keep the meaning, change the wording", "Đọc sâu · diễn đạt lại":"Read deeply · paraphrase", "Viết luận điểm rõ":"Build a clear argument", "Mở bài · nêu quan điểm":"Introduction · state your view", "Nói theo nhịp tự nhiên":"Speak with a natural rhythm", "Nghe mẫu · chia cụm":"Listen · practise in chunks", "Chưa có bài phù hợp. Thử từ khóa khác nhé.":"No matching practice. Try another search term.", "Cách luyện thêm":"More ways to practise", "Chunk practice, collocations và đọc sâu nằm trong phòng luyện tập.":"Find chunk practice, collocations and deep reading in the practice room.", "Khám phá phương pháp":"Explore practice methods", "LỘ TRÌNH HÔM NAY":"TODAY'S PLAN", "Các bước tiếp theo":"Next steps", "Mở lịch học":"Open schedule", "TỪ VỰNG":"VOCABULARY", "Ôn lại cụm từ đã lưu":"Review saved phrases", "5 phút":"5 minutes", "NÓI":"SPEAKING", "Shadowing: kể về một nơi bạn thích":"Shadowing: describe a place you like", "Nghe mẫu, chia cụm, rồi nói theo nhịp.":"Listen, break it into chunks, then speak along.", "8 phút":"8 minutes", "GÓC TỰ HỌC":"STUDY GUIDE", "Gợi ý hôm nay":"Today's suggestion", "MẪU":"SAMPLE", "Hôm nay mình nên bắt đầu từ đâu?":"Where should I start today?", "Thử 12 phút dictation trước nhé. Một mục tiêu nhỏ: nghe ra âm cuối /t/ và /d/.":"Try 12 minutes of dictation. Small goal: hear the final /t/ and /d/ sounds.", "Mở bài nghe":"Open listening practice", "GỢI Ý TIẾP THEO":"UP NEXT", "Còn 8 phút? Luyện shadowing":"Have 8 minutes? Try shadowing", "HỒ SƠ HỌC TẬP":"LEARNER PROFILE", "IELTS Academic · mục tiêu 6.5":"IELTS Academic · target 6.5", "TIẾN ĐỘ MỤC TIÊU":"GOAL PROGRESS", "Ước tính từ bài luyện mẫu, không phải điểm IELTS chính thức.":"An estimate based on sample practice, not an official IELTS score.", "Xem bản đồ tiến bộ":"View progress map", "NHỊP HỌC TUẦN NÀY":"THIS WEEK", "6 ngày":"6 days", "có học":"studied", "CN · nghỉ có kế hoạch":"Sun · planned rest", "Xem lịch tuần":"View weekly plan",
    "GÓC CỦA BẠN":"YOUR SPACE", "Một series IELTS.":"One IELTS series.", "Mở cuốn đầu tiên.":"Open your first book.", "Chọn một tập theo chủ đề. Bên trong, bốn kỹ năng chờ bạn mở.":"Choose a themed volume. Inside, four skills are ready to explore.", "THE COMPLETE PRACTICE SERIES":"THE COMPLETE PRACTICE SERIES", "Twenty themed volumes, each opening into all four IELTS skills.":"Twenty themed volumes, each with all four IELTS skills.", "Pick any book, any time":"Pick any book, any time", "Chọn một tập để bắt đầu":"Choose a volume to begin", "Mỗi tập mở ra đủ bốn kỹ năng":"Every volume includes all four skills", "Mở tập":"Open volume", "Mở sách":"Open book", "Choose your skill":"Choose your skill", "All practice books":"All practice books", "Bài luyện hôm nay":"Today's practice", "Chọn kỹ năng khác":"Choose another skill", "Nghe và chép chính tả":"Listen and write what you hear", "Bắt nhịp và nói theo":"Match the rhythm and speak along", "Ghi nhớ cụm có nghĩa":"Learn meaningful chunks", "Kết hợp từ tự nhiên":"Use natural word combinations", "Đọc sâu và diễn đạt lại":"Read deeply and paraphrase", "Nghe và bắt lấy âm cuối":"Listen for final sounds", "12 phút":"12 minutes", "Nghe câu mẫu, nhập lại điều bạn nghe được. Bạn có thể nghe lại trước khi xem đáp án.":"Listen to the sample and type what you hear. Replay it before checking your answer.", "CLIP MẪU · GIỌNG ANH - MỸ":"SAMPLE CLIP · AMERICAN ENGLISH", "Sẵn sàng":"Ready", "Câu bạn nghe được":"What you heard", "Kiểm tra câu trả lời":"Check answer", "Hiện gợi ý":"Show hint", "Gợi ý học:":"Study tip:", "Lưu bài":"Save practice", "Bài luyện hôm nay":"Today's practice", "Chọn kỹ năng.":"Choose a skill.", "Mở một trong bốn cuốn kỹ năng để bắt đầu.":"Open one of the four skill books to begin.", "Luyện tập":"Practice", "Lịch":"Schedule", "Giao diện":"Appearance",
    "LỊCH HỌC":"STUDY PLAN", "BẠN LÀ NGƯỜI CẦM NHỊP":"YOU SET THE PACE", "Lịch hợp với":"A schedule that fits", "đời sống của bạn.":"your life.", "Chọn ngày học, thời lượng và ngày nghỉ. Lỡ một buổi thì dời lịch, không mất tiến độ.":"Choose study days, session lengths and rest days. Reschedule missed sessions without losing progress.", "＋ Thêm buổi học":"＋ Add a session", "TUẦN NÀY":"THIS WEEK", "phút đã học":"minutes studied", "NHỊP ĐÃ CHỌN":"YOUR ROUTINE", "Ngày nghỉ":"Rest day", "Lỡ buổi học? Không sao.":"Missed a session? That's okay.", "THI THỬ":"MOCK TEST", "CHUẨN BỊ CHO NGÀY THI":"GET READY FOR TEST DAY", "Làm quen với":"Get comfortable with", "áp lực thời gian.":"time pressure.", "Bản mẫu hiện có bài luyện từng kỹ năng. Bộ đề thi thử đầy đủ sẽ được bổ sung sau.":"The prototype includes skill practice. Full mock tests will be added later.", "Thêm buổi học":"Add a study session", "Chọn một mục tiêu nhỏ để đưa vào lịch.":"Choose a small goal for your schedule.", "Nội dung":"Activity", "Ngày":"Day", "Thời lượng":"Duration", "Thêm vào lịch":"Add to schedule"
  };
  var reverseTranslations = Object.keys(translations).reduce(function (result, key) { result[translations[key]] = key; return result; }, {});
  var currentLanguage = document.documentElement.lang === "en" ? "en" : "vi";
  function translateValue(value, language) {
    var dictionary = language === "en" ? translations : reverseTranslations;
    var key = value.trim();
    return key && dictionary[key] ? value.replace(key, dictionary[key]) : value;
  }
  function translateAttributes(language) {
    var dictionary = language === "en" ? translations : reverseTranslations;
    document.querySelectorAll("[placeholder],[aria-label],[title],[data-toast]").forEach(function (element) {
      ["placeholder", "aria-label", "title", "data-toast"].forEach(function (name) {
        if (element.hasAttribute(name)) element.setAttribute(name, translateValue(element.getAttribute(name), language));
      });
    });
  }
  function applyLanguage(language) {
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) walker.currentNode.nodeValue = translateValue(walker.currentNode.nodeValue, language);
    translateAttributes(language);
    document.documentElement.lang = language;
    switcher.setAttribute("data-active-language", language);
    buttons.forEach(function (item) { item.setAttribute("aria-pressed", item.getAttribute("data-language") === language ? "true" : "false"); });
    currentLanguage = language;
    try { localStorage.setItem("ielts-farmer-language", language); } catch (error) {}
  }
  buttons.forEach(function (button) { button.addEventListener("click", function () { applyLanguage(button.getAttribute("data-language")); }); });
  var savedLanguage = "vi";
  try { savedLanguage = localStorage.getItem("ielts-farmer-language") || "vi"; } catch (error) {}
  if (savedLanguage !== currentLanguage) applyLanguage(savedLanguage);
  new MutationObserver(function (records) {
    if (currentLanguage !== "en") return;
    records.forEach(function (record) { record.addedNodes.forEach(function (node) {
      if (node.nodeType === Node.TEXT_NODE) node.nodeValue = translateValue(node.nodeValue, "en");
      else if (node.nodeType === Node.ELEMENT_NODE) {
        var walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
        while (walker.nextNode()) walker.currentNode.nodeValue = translateValue(walker.currentNode.nodeValue, "en");
      }
    }); });
  }).observe(document.body, { childList: true, subtree: true });
})();

document.querySelectorAll('.language-switch [data-language]').forEach((button) => {
  button.addEventListener('click', updateHomeProfile);
});

// Progress board: switch between current and first diagnostic band scores
(function () {
  const prev = document.getElementById('pb-prev');
  const next = document.getElementById('pb-next');
  if (!prev || !next) return;
  const goal = document.getElementById('pb-goal-band');
  const goalInline = document.getElementById('pb-goal-inline');
  const goalLabel = document.getElementById('pb-goal-label');
  const badgeGoal = document.getElementById('pb-badge-goal');
  const bandTrack = document.querySelector('#view-progress .pb-band-track');
  const streakCount = document.getElementById('pb-streak-count');
  const calendar = document.getElementById('pb-calendar');
  const monthLabel = document.getElementById('pb-month');
  const currentBand = 6;
  const locale = () => document.documentElement.lang === 'en' ? 'en-US' : 'vi-VN';
  function syncGoal() {
    const target = localStorage.getItem('ielts-farmer-goal-band') || '6.5';
    goal.textContent = target;
    goalInline.textContent = target;
    badgeGoal.textContent = target;
    goalLabel.textContent = document.documentElement.lang === 'en' ? `Target ${target}` : `Mục tiêu ${target}`;
    const progress = Math.min(100, currentBand / Number(target) * 100);
    bandTrack.querySelector('i').style.width = `${progress}%`;
    bandTrack.setAttribute('aria-label', document.documentElement.lang === 'en'
      ? `Current band ${currentBand.toFixed(1)} out of target ${target}`
      : `Band hiện tại ${currentBand.toFixed(1)} trên mục tiêu ${target}`);
  }
  function renderCalendar() {
    const language = document.documentElement.lang;
    const today = new Date();
    const year = today.getFullYear();
    const month = today.getMonth();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const firstWeekday = (new Date(year, month, 1).getDay() + 6) % 7;
    const streakDays = Number(streakCount.textContent);
    const streakStart = new Date(year, month, today.getDate() - streakDays + 1);
    const dateLabel = new Intl.DateTimeFormat(locale(), { day: 'numeric', month: 'long', year: 'numeric' });
    const weekLabel = new Intl.DateTimeFormat(locale(), { weekday: 'short' });
    monthLabel.textContent = new Intl.DateTimeFormat(locale(), { month: 'long', year: 'numeric' }).format(today);
    calendar.setAttribute('aria-label', language === 'en' ? 'Study streak calendar' : 'Lịch streak học tập');
    calendar.replaceChildren();
    const weekdayRow = document.createElement('div');
    weekdayRow.className = 'pb-calendar-weekdays';
    weekdayRow.setAttribute('role', 'row');
    for (let weekday = 0; weekday < 7; weekday += 1) {
      const label = document.createElement('span');
      label.className = 'pb-calendar-weekday';
      label.textContent = weekLabel.format(new Date(2024, 0, 1 + weekday));
      label.setAttribute('role', 'columnheader');
      weekdayRow.append(label);
    }
    calendar.append(weekdayRow);
    const cellCount = Math.ceil((firstWeekday + daysInMonth) / 7) * 7;
    for (let cell = 0; cell < cellCount; cell += 1) {
      if (cell % 7 === 0) {
        const week = document.createElement('div');
        week.className = 'pb-calendar-week';
        week.setAttribute('role', 'row');
        calendar.append(week);
      }
      const week = calendar.lastElementChild;
      const dayNumber = cell - firstWeekday + 1;
      const day = document.createElement('span');
      if (dayNumber < 1 || dayNumber > daysInMonth) {
        day.className = 'pb-calendar-empty';
        day.setAttribute('role', 'gridcell');
        day.setAttribute('aria-hidden', 'true');
        week.append(day);
        continue;
      }
      const date = new Date(year, month, dayNumber);
      const inStreak = date >= streakStart && date <= today;
      day.className = `pb-calendar-day${inStreak ? ' is-streak' : ''}${dayNumber === today.getDate() ? ' is-today' : ''}`;
      day.textContent = String(dayNumber);
      day.setAttribute('role', 'gridcell');
      day.setAttribute('aria-label', `${dateLabel.format(date)}${inStreak ? (language === 'en' ? ', study streak day' : ', ngày trong chuỗi học') : ''}`);
      week.append(day);
    }
  }
  syncGoal();
  renderCalendar();
  document.getElementById('save-settings').addEventListener('click', syncGoal);
  document.querySelectorAll('.language-switch [data-language]').forEach((button) => button.addEventListener('click', () => {
    syncGoal();
    renderCalendar();
  }));
  // Sample data: Reading and Speaking rose 0.5, Listening is stable, Writing has no earlier score
  const scores = { now: [6.5, 6, 5.5, 6], before: [6.5, 5.5, null, 5.5] };
  function show(period) {
    document.querySelectorAll('#view-progress .pb-col').forEach((column, index) => {
      const band = scores[period][index];
      column.querySelector('strong').textContent = band === null ? '—' : band.toFixed(1);
      column.querySelector('i').style.height = `${band === null ? 0 : band * 11}%`;
    });
    document.getElementById('pb-period').textContent = period === 'now' ? 'Bản đồ hiện tại' : 'Bài chẩn đoán đầu';
    prev.disabled = period === 'before';
    next.disabled = period === 'now';
  }
  prev.addEventListener('click', () => show('before'));
  next.addEventListener('click', () => show('now'));
})();

// Exam layout: countdown timer, question palette and word count in full-practice mode
(function () {
  const shell = document.querySelector('.app-shell');
  const heading = document.querySelector('.workspace-heading-actions');
  const material = document.getElementById('book-material');
  const body = document.getElementById('book-material-body');
  const response = document.querySelector('.answer-area textarea');
  if (!shell || !heading || !material || !body) return;

  const timer = document.createElement('span');
  timer.className = 'exam-timer';
  heading.prepend(timer);
  const palette = document.createElement('div');
  palette.className = 'exam-palette';
  material.append(palette);
  const words = document.createElement('small');
  words.className = 'exam-words';
  if (response) response.after(words);

  let key = '';
  let endsAt = 0;
  function tick() {
    if (!shell.classList.contains('full-practice-mode')) { key = ''; return; }
    const duration = document.getElementById('exercise-duration').textContent;
    const current = `${activePracticeBook}:${activeExercise}`;
    if (current !== key) {
      key = current;
      endsAt = Date.now() + (parseInt(duration, 10) || 20) * 60000;
    }
    const left = Math.max(0, Math.round((endsAt - Date.now()) / 1000));
    timer.textContent = `⏱ ${String(Math.floor(left / 60)).padStart(2, '0')}:${String(left % 60).padStart(2, '0')}`;
  }
  function drawPalette() {
    palette.replaceChildren(...[...body.querySelectorAll('.full-test-answer')].map((input) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = Number(input.dataset.answerIndex) + 1;
      button.classList.toggle('done', Boolean(input.value.trim()));
      button.addEventListener('click', () => input.focus());
      input.addEventListener('input', () => button.classList.toggle('done', Boolean(input.value.trim())));
      return button;
    }));
  }
  function countWords() {
    words.textContent = `Words: ${response.value.split(/\s+/).filter(Boolean).length}`;
  }
  new MutationObserver(drawPalette).observe(body, { childList: true });
  if (response) response.addEventListener('input', countWords);
  document.addEventListener('click', () => setTimeout(() => { tick(); if (response) countWords(); }));
  setInterval(tick, 1000);
  drawPalette();
})();

// Exam question types, bottom navigator and speaking timers
(function () {
  const body = document.getElementById('book-material-body');
  const material = document.getElementById('book-material');
  const parts = document.getElementById('full-test-navigation');
  const palette = document.querySelector('.exam-palette');
  if (!body || !material || !parts || !palette) return;
  const make = (tag, className, text) => Object.assign(document.createElement(tag), { className, textContent: text || '' });

  // One bottom bar: previous part, parts, next part, then question numbers
  const bar = make('div', 'exam-bar');
  const step = (label, text, offset) => {
    const button = make('button', 'exam-step', text);
    button.type = 'button';
    button.setAttribute('aria-label', label);
    button.addEventListener('click', () => {
      const tabs = [...parts.children];
      const index = tabs.findIndex((tab) => tab.getAttribute('aria-current') === 'true');
      if (tabs[index + offset]) tabs[index + offset].click();
    });
    return button;
  };
  const row = make('div', 'exam-parts');
  row.append(step('Previous part', '←', -1), parts, step('Next part', '→', 1));
  bar.append(row, palette);
  material.append(bar);

  // Turn A/B/C and True/False/Not Given questions into radio buttons
  function upgrade() {
    body.querySelectorAll('.full-test-question').forEach((label) => {
      const input = label.querySelector('.full-test-answer');
      const prompt = label.querySelector('span');
      const test = bookOneFullTests[activeExercise === 'dictation' ? 'listening' : 'reading'];
      const answer = test.segments.flatMap((segment) => segment.questions)[input.dataset.answerIndex]?.answer || '';
      const text = prompt.lastChild.textContent;
      const choice = text.match(/^(.*?)\s+A\s+(.+?)\s+B\s+(.+?)\s+C\s+(.+)$/);
      let options = null;
      if (choice) options = ['A', 'B', 'C'].map((letter, i) => [letter, `${letter}  ${choice[i + 2]}`]);
      else if (/^(true|false|not given)$/i.test(answer)) options = ['TRUE', 'FALSE', 'NOT GIVEN'].map((v) => [v, v]);
      else if (/^(yes|no)$/i.test(answer)) options = ['YES', 'NO', 'NOT GIVEN'].map((v) => [v, v]);
      if (!options) return;
      if (choice) prompt.lastChild.textContent = choice[1];
      const block = make('div', 'full-test-question exam-choice');
      const list = make('div', 'exam-options');
      options.forEach(([value, caption]) => {
        const option = make('label', '');
        const radio = Object.assign(document.createElement('input'), { type: 'radio', name: `q${input.dataset.answerIndex}`, checked: input.value === value, disabled: input.disabled });
        radio.addEventListener('change', () => { input.value = value; input.dispatchEvent(new Event('input', { bubbles: true })); });
        option.append(radio, document.createTextNode(caption));
        list.append(option);
      });
      input.hidden = true;
      block.append(prompt, list, input);
      label.replaceWith(block);
    });
  }
  new MutationObserver(upgrade).observe(body, { childList: true });
  upgrade();

  // Speaking: 1 minute to prepare, 2 minutes to talk
  const speaking = make('div', 'exam-speaking');
  const clock = make('strong', '', '');
  let interval;
  [['Prepare 1:00', 60], ['Speak 2:00', 120]].forEach(([caption, seconds]) => {
    const button = make('button', 'exam-step', caption);
    button.type = 'button';
    button.addEventListener('click', () => {
      clearInterval(interval);
      let left = seconds;
      const show = () => { clock.textContent = left > 0 ? `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}` : 'Time is up'; };
      show();
      interval = setInterval(() => { left -= 1; show(); if (left <= 0) clearInterval(interval); }, 1000);
    });
    speaking.append(button);
  });
  speaking.append(clock);
  document.querySelector('.answer-area')?.prepend(speaking);
})();
