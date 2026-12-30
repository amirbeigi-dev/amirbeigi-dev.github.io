// All text that repeats or belongs to a case study. Edit here; site.js only draws it.
const bars=(rows,unit)=>{const m=Math.max(...rows.map(r=>r[1]));return rows.map(([l,v,t,me])=>`<div class="row${me?' me':''}"><span>${l}</span><div><i style="width:${v/m*66}%"></i><span>${t}${unit}</span></div></div>`).join('')};
const say=(words,size)=>`<div class="say" dir="ltr" lang="en" style="font-size:${size}">${words.map(w=>Array.isArray(w)?`<span><b>${w[0]}</b><em>${w[1]}</em></span>`:`<span>${w}</span>`).join('')}</div>`;
// Rows: direct answer right / wrong. Columns: answer with search right / wrong.
const quad=(rr,harm,resc,ww)=>`<div class="quad"><span></span><span>With search:<br>right</span><span>With search:<br>wrong</span><span>Without:<br>right</span><div>${rr}<br>no change</div><div class="me">${harm}<br>harmed</div><span>Without:<br>wrong</span><div class="me">${resc}<br>helped</div><div>${ww}<br>no change</div></div>`;
const pc=n=>`<b>${n}%</b>`;
const COMMANDS=[
 ['Copy','copy a file',['Copy',['report.pdf','source'],'to',['Archive','destination']]],
 ['Rename','rename a file',['Rename',['report.pdf','source'],'to',['final.pdf','new name']]],
 ['Create','create a folder',['Create a folder called',['Drafts','new name'],'in',['Documents','destination']]],
 ['Find','find a file',['Find',['report.pdf','query']]],
 ['Do not open','take no action',['Do not open Notepad']]];
const VA='https://github.com/Vantage-AILabs/Voice-Action-Desktop';
const PROJECTS=[
{id:'dera-joint',name:'DeRA-Joint',kind:'Retrieval research. Capstone, in progress',
 text:'Studies how to predict, before searching, whether looking up documents will help a language model or mislead it.',
 nums:[['Next stage','training the model']],links:[],
 lead:'When is a search worth it for a language model?',
 meta:'Capstone project, 2026 to 2027, in progress. Four AI and three software engineering students. I lead the mathematical design.',
 blocks:[
 ['The problem','<p>Assistants that use retrieval often search for every question. Searching takes time and energy, and a misleading document can turn a right answer into a wrong one. DeRA-Joint aims to decide before any search takes place.</p>'],
 ['The idea','<p>Knowing how likely each route is to be right is not enough. The same two probabilities can hide a lot of harm or almost none, depending on how the two outcomes are linked.</p><p>My design learns that link as a single number between 0 and 1. A fixed formula then turns it into the chance of all four outcomes, and always agrees with the two probabilities it started from.</p>'],
 ['Team','<p>AI team: Amirhossein Beigi, Barbod Borhani, Amirhassan Charvadari and Mansoureh Fahimi. Three software engineering students are designing the platform around it.</p>'],
 ['Tools','<ul class="tags"><li>Python</li><li>PyTorch</li><li>Qwen3-4B</li><li>BM25</li><li>TriviaQA</li></ul>']]},
{id:'voice-action',name:'Voice Action Desktop',kind:'Language understanding. Team of three, 2026',
 text:'A Windows assistant that opens apps and organises files from spoken or typed English. I built the part that understands the command.',
 nums:[['81–92%','of commands fully right, on four synthetic sets'],['8 intents','and 5 kinds of detail']],links:[['Code on GitHub',VA]],
 lead:'Turning a spoken sentence into an action that is safe to carry out.',
 meta:'Team project, October to December 2026. My part: language understanding, name matching, evaluation and integration.',
 links2:[['Code on GitHub',VA],['25-second demo',VA+'/blob/main/docs/DEMO.md']],
 blocks:[
 ['The problem','<p>“Copy report.pdf to Archive” is easy for a person. A program has to work out what is being asked, which words are the file and which are the destination, and whether those things exist. A mistake could move the wrong file, so it also has to know when to do nothing.</p><figure><img src="voice-action.jpg" width="1600" height="832" loading="lazy" alt="Main window of Voice Action Desktop, with a recording button, a box for typed commands and six quick commands"></figure>'],
 ['How it works','<ul class="flow"><li>Speech</li><li>Whisper transcript</li><li class="me">Intent and details</li><li class="me">Match to real files and apps</li><li>Verifier</li><li>User confirms</li><li>Windows action</li></ul><small>The green steps are the ones I worked on. Before changing a file, the app shows the action and asks for confirmation.</small>'],
 ['What the model finds','<div id="cmd" style="min-height:112px"></div><div class="btns" id="pick" role="group" aria-label="Example commands"></div><small>Fixed examples that show the output format. The model is not running on this page.</small>'],
 ['My part','<ul class="pts"><li>Trained DistilBERT to predict the intent and label each word in one pass, with a Viterbi decoder that keeps the labels consistent.</li><li>Fine-tuned Qwen3-4B with QLoRA as a second, larger option.</li><li>Worked on matching the names people say to approved apps, files and folders.</li><li>Evaluated the models on synthetic test sets and worked on connecting them to the desktop app.</li></ul>'],
 ['Results',`${bars([['New places',91.56,'91.6',1],['Diagnostic',83.25,'83.3',1],['New names',82.5,'82.5',1],['Held out',81.09,'81.1',1]],'%')}<small>Share of commands where DistilBERT got the intent and every detail right. Four synthetic sets of 640 to 800 commands.</small>
 <p>All four sets are synthetic and were inspected during development. The model has not been tested on an independent set of real user commands, so these are not real-world success rates.</p>`],
 ['Team','<p><a href="https://github.com/borhanibarbod">Barbod Borhani</a> worked on speech recognition and the Windows app. <a href="https://github.com/MansourehFahimi">Mansoureh Fahimi</a> worked on verification and the decision policy.</p>'],
 ['Tools','<ul class="tags"><li>Python</li><li>PyTorch</li><li>DistilBERT</li><li>Qwen3-4B</li><li>QLoRA</li></ul>']]},
{id:'nat-htr',name:'NAT-HTR',kind:'Handwriting recognition. Individual project, 2026',
 text:'Designed for fast handwriting recognition. It keeps TrOCR’s image encoder but replaces the step-by-step decoder, so a full line is read in one pass.',
 nums:[['6.44%','character errors, against 4.72% for TrOCR'],['About 1.5×','faster than TrOCR with its cache on, 2.9× with it off']],links:[['Code on GitHub','https://github.com/amirbeigi-dev/NAT-HTR']],links2:[['Code on GitHub','https://github.com/amirbeigi-dev/NAT-HTR']],
 lead:'How much accuracy does it cost to read a whole line in one pass?',
 meta:'Individual project for a deep learning course, May to June 2026.',
 blocks:[
 ['The problem','<p>TrOCR is a strong handwriting model, but its decoder writes the text one token at a time, so each line needs many steps and that takes time. I built NAT-HTR for speed: the same image encoder predicts the whole line at once.</p>'],
 ['How it works',`<ul class="flow"><li>Line image</li><li>TrOCR encoder</li><li class="me">Stroke detail added by a small CNN</li><li class="me">Three row bands per column</li><li class="me">Width and transformer layers</li><li class="me">CTC heads</li><li>Text</li></ul><small>The green steps are the parts I designed and trained on top of the pretrained encoder.</small>
 <ul class="pts"><li><strong>Row bands.</strong> CTC needs a left-to-right sequence, but the encoder returns a grid. Averaging each column would blur a dot into a descender, so the model keeps a top, middle and bottom band.</li><li><strong>Several exits.</strong> CTC heads sit at different depths. They guide training and show how accuracy grows with depth, from 15.25% character errors at the first exit to 6.44% at the last.</li><li><strong>Staged training.</strong> Training runs in six stages. Two of them train only side heads while everything else is frozen, and a stage is kept only if validation accuracy does not drop.</li></ul>`],
 ['Results',`<table><thead><tr><th>Model</th><th>Character errors</th><th>Word errors</th></tr></thead><tbody><tr class="me"><td>NAT-HTR</td><td>6.44%</td><td>22.06%</td></tr><tr><td>TrOCR</td><td>4.72%</td><td>11.63%</td></tr><tr><td>One CTC head</td><td>13.73%</td><td>42.49%</td></tr></tbody></table><small>IAM test set, 2,915 lines, greedy decoding for NAT-HTR.</small>
 <p>Speed on an NVIDIA Tesla T4, in batches of four: 61 ms per line for NAT-HTR, 91 ms for TrOCR with its decoder cache on and 175 ms with it off.</p><p>That makes NAT-HTR about 1.5× faster than TrOCR with the cache on, and 2.9× faster with it off. The first figure is the fair one, because the cache saves TrOCR from repeating work.</p><p>Reading in one pass has a price: TrOCR makes about half as many word errors.</p>`],
 ['What did not work','<ul class="pts"><li>A branch that tried to correct low-confidence regions did not help. The best correction strength on validation was zero.</li><li>Even picking the best exit for each line with the right answer in hand gives 6.09%, so choosing exits more cleverly would gain little.</li><li>TrOCR’s encoder had already been tuned on this dataset, so the results do not show how the model handles other handwriting.</li></ul>'],
 ['Tools','<ul class="tags"><li>Python</li><li>PyTorch</li><li>Hugging Face Transformers</li><li>CTC</li><li>IAM dataset</li></ul>']]}];
const MORE=[
 ['Human activity recognition','Recognises six activities, such as walking and sitting, from smartphone sensor data. The support vector machine chosen by cross-validation reached 95.1% accuracy on 9 people who were not in the training data. PCA cut 561 features to 67 and lowered that to 93.5%.','Course project. scikit-learn','har','HAR-SVM-PCA'],
 ['Bookstore on Kubernetes','A small REST API for adding, finding and deleting books, with a MongoDB database. Packaged with Docker and set up to run on Kubernetes.','Course project. Flask, MongoDB','books','Bookstore-API'],
 ['Rating recommender','Predicts how a user would rate an item from the ratings of similar users, using only the C++ standard library. I worked on the main data structures and reading the input.','Group coursework. C++','recommender','Collaborative-Filtering-Recommender'],
 ['Travelling salesman','Compares three ways to find a short round trip through up to 200 cities. In our tests the simplest method, a greedy tour improved step by step, found the shortest 200-city route.','Group coursework. Python','tsp','TSP-Metaheuristics'],
 ['Inflation in Iran, 1960 to 2023','A statistical study of 64 years of World Bank data, asking whether inflation has changed over the decades.','Group coursework. R','inflation'],
 ['NoteGraph','A product concept for a note-taking tool, taken from idea to report, poster and slides for an entrepreneurship course. No prototype was built.','Individual coursework. Product design','notegraph']];
const HONOURS=[['High Honour Roll','Fall 2026–27'],['Honour Roll','Spring 2025–26'],['Honour Roll','Fall 2025–26'],['Honour Roll','Spring 2024–25'],['High Honour Roll','Fall 2024–25'],['Honour Roll','Fall 2023–24']];
// [title, issuer, date, code, isProgramme]
const CERTS=[
['IBM Deep Learning with PyTorch, Keras and TensorFlow','IBM, professional certificate','May 2026','FU1DG856L3WC',1],
['IBM Machine Learning','IBM, professional certificate','Dec 2025','23EYHJ5EEXMX',1],
['Explainable AI (XAI)','Duke University, specialization','Dec 2025','G09FBHU8AE1H',1],
['Build Intelligent AI Agents with GenAI','Starweaver','Nov 2026','4Q564BRXKZ8D'],
['Advanced Creative Thinking and AI: Tools for Success','Imperial College London','Nov 2026','QKI10XNM43IB'],
['Introduction to Deep Learning & Neural Networks with Keras','IBM','','OLGVTWCS6C40'],
['Deep Learning with Keras and TensorFlow','IBM','','AJCLXTNPMM1V'],
['Introduction to Neural Networks and PyTorch','IBM','','AJ1KAKHTT982'],
['Deep Learning with PyTorch','IBM','','056ZRBBY01BB'],
['AI Capstone Project with Deep Learning','IBM','','OR1U5CZAYHDW'],
['Exploratory Data Analysis for Machine Learning','IBM','','NX7XJWROIBGH'],
['Supervised Machine Learning: Regression','IBM','','KA6R2EAM3XAC'],
['Supervised Machine Learning: Classification','IBM','','WTT371QIWJQ2'],
['Unsupervised Machine Learning','IBM','','44M29DLFCI53'],
['Deep Learning and Reinforcement Learning','IBM','','UO7XJSFRSMGR'],
['Machine Learning Capstone','IBM','','U6LK00XB9GF9'],
['Developing Explainable AI (XAI)','Duke University','','0DZFM1ONOJU1'],
['Interpretable Machine Learning','Duke University','','7WEYFOV4LZ6S'],
['Explainable Machine Learning (XAI)','Duke University','','NQBT4V6LL3Y9'],
['Microservice Architectures','Vanderbilt University','Dec 2025','YIVG9YYOHJH8'],
['Introduction to Microsoft Azure Cloud Services','Microsoft','Dec 2025','XH3Z8CMMGZ5E'],
['Migrating a Monolithic Website to Microservices on Google Kubernetes Engine','Google Cloud, project','Dec 2025','YVA1MEDZ4YUV'],
['Building Statistical Models in R: Linear Regression','Coursera','Apr 2025','ZZ4JHDHS5EKT'],
['Data Analysis in R: Predictive Analysis with Regression','Coursera','Apr 2025','B31VXTXB6IAP'],
['Using Probability Distributions for Real World Problems in R','Coursera','Apr 2025','FLU4DO8FG3LS'],
['RStudio for Six Sigma: Hypothesis Testing','Coursera','Apr 2025','ZOWF70ILIZDO'],
['Using Descriptive Statistics to Analyze Data in R','Coursera','Apr 2025','E5QGOZVQBEAR'],
['Calculating Descriptive Statistics in R','Coursera','Apr 2025','GQUS6J9XEQKO'],
['Importing Data into R','Coursera','Apr 2025','V3KHFJF0ZDPJ'],
['Getting Started with RStudio','Coursera','Apr 2025','D6BEV9AU5AZ7'],
['Introduction to R: Basic R Syntax','Coursera','Apr 2025','9JHSXPF69BB4'],
['Getting Started with R','Coursera','Mar 2025','70EEY3RVSQUN'],
['Foundations of AI and Machine Learning','Microsoft','Dec 2024','FO3Z8439VH98'],
['Crash Course on Python','Google','Dec 2023','VEWC254GTZ45'],
['AI For Everyone','DeepLearning.AI','Dec 2023','9EHPW29B5UCZ'],
['AI Foundations: How Artificial Intelligence Works','IBM','Nov 2023','VYAZNNVJQ55N']];

// [name, Credly badge id, image file]
const BADGES=[
["IBM Deep Learning with PyTorch, Keras and Tensorflow Professional Certificate","4304fcff-c0c5-4ba3-b425-e017cfa3e35a","ibm-deep-learning-with-pytorch-keras-and-tensorflow-professional-certificate.png"],
["Advanced Deep Learning Specialist","743cd5bd-5182-4fec-8dfd-50541001039d","advanced-deep-learning-specialist.png"],
["AI Capstone Project with Deep Learning","de2aa02f-afa3-4963-8ef5-a4b95e2bdbd6","ai-capstone-project-with-deep-learning.png"],
["Deep Learning and Reinforcement Learning","4f4a2d44-76e3-487a-8cfd-a52dc26d9f6c","deep-learning-and-reinforcement-learning.png"],
["Deep Learning Essentials with Keras","a5a3f238-b59e-408c-b3cc-d2019e5a39cc","deep-learning-essentials-with-keras.png"],
["Deep Learning with PyTorch","f57c1b96-06ca-49ee-9838-f788c0d42eb9","deep-learning-with-pytorch.png"],
["Exploratory Data Analysis for Machine Learning","b667b528-78d9-4033-a013-6e1b1f926929","exploratory-data-analysis-for-machine-learning.png"],
["Introduction to Neural Networks with PyTorch","62443672-671f-4783-aca8-b7fce6a1ae96","introduction-to-neural-networks-with-pytorch.png"],
["Machine Learning Capstone","2e833030-c983-4ae1-97aa-cd75050c8f74","machine-learning-capstone.png"],
["Supervised Machine Learning: Classification","953dd1e8-294b-4b93-bfaa-5a39b32d6a6b","supervised-machine-learning-classification.png"],
["Supervised Machine Learning: Regression","33d4da09-cecc-4d52-b9b6-9c7311810fc7","supervised-machine-learning-regression.png"],
["Unsupervised Machine Learning","c9e14f63-436a-4a6f-9cc7-89b1be371bce","unsupervised-machine-learning.png"]
];
