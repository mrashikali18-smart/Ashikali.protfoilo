from reportlab.lib.pagesizes import A4
from reportlab.platypus import SimpleDocTemplate, Paragraph
from reportlab.lib.styles import getSampleStyleSheet
s = getSampleStyleSheet()
f = [Paragraph('A. Ashik Ali', s['Title']), Paragraph('Aspiring Software Engineer | Full Stack Developer<br/>Tamil Nadu, India | 9042143084 | mr.ashikali18@gmail.com<br/>github.com/mrashikali18-smart | linkedin.com/in/ashik-ali-a-92b143421', s['Normal'])]
def sec(t, *lines):
    f.append(Paragraph(t, s['Heading2'])); f.extend(Paragraph(l, s['Normal']) for l in lines)
sec('Career Objective', 'To continuously develop my software engineering skills, build meaningful digital products and become a skilled full-stack software engineer.')
sec('Education', '<b>B.E. Computer Science and Engineering</b>, M.E.T College of Engineering (2026-2030)', '<b>Higher Secondary Education</b>, completed 2026, 80%')
sec('Technical Skills', 'Languages: C, C++, Java, Python, JavaScript', 'Frontend: HTML5, CSS3, React.js', 'Backend: Node.js, Express.js, Django', 'Databases: MySQL, MongoDB, SQLite', 'Tools: JWT, VS Code, Git, GitHub, Postman, Canva')
sec('Projects', '<b>Find Jobs - AI Career Portal</b> (findjobs-phi.vercel.app)', 'React.js, Node.js, Express.js, MongoDB, JWT, Tailwind CSS. Job search, application tracking, networking and recruiter applicant pipeline.', '<b>CorrectWay - AI Career Guidance Portal</b> (correctway-ai.onrender.com)', 'Python, Django, SQLite. 25-question career-fit quiz across 20 career profiles with explainable rule-based scoring.')
sec('Certifications', 'Full Stack Development Course', 'DCA - Diploma in Computer Applications')
sec('Strengths', 'Quick learning, communication, time management, problem solving')
sec('Languages and Interests', 'Tamil (Native), English (Professional Working Proficiency)', 'Programming, Sports, Music')
SimpleDocTemplate('public/Ashik_Ali_Resume.pdf', pagesize=A4, title='A. Ashik Ali - Resume').build(f)
