// ============================================
// EchoLearn — Practice Questions Page
// ============================================

import { languages } from '../data/languages.js';
import { state } from '../state.js';
import { renderProgressBar } from '../utils/progress.js';
import { animateFadeInUp, setupNavbarScroll } from '../utils/animations.js';
import { formatText } from '../utils/textFormatter.js';
import { WavyLines } from '../utils/wavyLines.js';
import { getAITutorResponse } from '../utils/ai.js';
import gsap from 'gsap';

let wavyBackground = null;


export function renderPractice(params) {
  const lang = languages.find(l => l.id === params.id);
  if (!lang) return '<div class="container" style="padding-top: 8rem;"><h1>Language not found</h1></div>';

  const lessonIndex = params.lesson !== undefined ? parseInt(params.lesson) : null;
  let questions = lang.practiceQuestions;
  
  if (lessonIndex !== null) {
    questions = questions.filter(q => q.lessonIndex === lessonIndex);
    // If no questions found for this lesson, fall back to all questions but show a warning
    if (questions.length === 0) questions = lang.practiceQuestions;
  }

  const html = `
    <nav class="navbar scrolled">
      <div class="navbar-inner">
        <div class="navbar-logo" onclick="location.hash='/'">
          <div class="navbar-logo-icon">⟨/⟩</div>
          EchoLearn
        </div>
        <div class="navbar-links" id="navLinks">
          <a class="navbar-link" href="#/">Home</a>
          <a class="navbar-link" href="#/dashboard">Dashboard</a>
          <a class="navbar-link" href="#/language/${lang.id}">${lang.name}</a>
        </div>
        <button class="mobile-menu-btn" id="mobileMenuBtn" aria-label="Menu">
          <span></span><span></span><span></span>
        </button>
      </div>
    </nav>

    <div class="practice-page isidor-theme">
      <canvas id="wavy-canvas" style="position:fixed; top:0; left:0; width:100%; height:100%; z-index:0; pointer-events:none;"></canvas>
      <div class="container-narrow">
        <div class="back-btn" onclick="location.hash='${lessonIndex !== null ? `/lesson/${lang.id}/${lessonIndex}` : `/language/${lang.id}`}'" id="back-to-lang">
          ← Back to ${lessonIndex !== null ? `Lesson ${lessonIndex + 1}` : lang.name}
        </div>
        
        <div style="display: flex; align-items: center; gap: var(--space-md); margin-bottom: var(--space-lg);">
          <div style="width: 48px; height: 48px; border-radius: 12px; background: ${lang.bgColor}; color: ${lang.color}; display: flex; align-items: center; justify-content: center; font-weight: 700; font-family: var(--font-mono); font-size: 1.1rem; border: 1px solid ${lang.borderColor};">${lang.icon}</div>
          <div>
            <h1 style="font-size: 1.5rem; font-weight: 800; letter-spacing: -0.02em;">${lessonIndex !== null ? `${lang.name}: Lesson ${lessonIndex + 1}` : `${lang.name} Practice`}</h1>
            <p style="font-size: 0.85rem; color: var(--text-tertiary);">${questions.length} questions ${lessonIndex !== null ? 'for this topic' : ''}</p>
          </div>
        </div>

        <div class="quiz-progress">
          <span class="quiz-progress-text" id="progressText">1 / ${questions.length}</span>
          ${renderProgressBar(0)}
        </div>

        <div id="questionContainer"></div>

        <div class="quiz-actions" id="quizActions">
          <button class="btn btn-secondary" id="prevBtn" disabled>← Previous</button>
          <div id="feedbackArea"></div>
          <button class="btn btn-primary" id="nextBtn">Check Answer</button>
        </div>
      </div>
    </div>
  `;

    setTimeout(() => {
    setupNavbarScroll();
    initPracticeQuiz(lang, questions);

    const canvas = document.getElementById('wavy-canvas');
    if (canvas) {
      if (wavyBackground) wavyBackground.destroy();
      wavyBackground = new WavyLines(canvas);
    }

    const menuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');
    if (menuBtn && navLinks) {
      menuBtn.addEventListener('click', () => navLinks.classList.toggle('open'));
      navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => navLinks.classList.remove('open'));
      });
    }
  }, 100);

  return html;
}

function initPracticeQuiz(lang, questions) {
  let currentQ = 0;
  let answers = new Array(questions.length).fill(-1);
  let checked = new Array(questions.length).fill(false);
  let correct = 0;

  const container = document.getElementById('questionContainer');
  const nextBtn = document.getElementById('nextBtn');
  const prevBtn = document.getElementById('prevBtn');
  const progressText = document.getElementById('progressText');
  const feedbackArea = document.getElementById('feedbackArea');

  function renderQuestion(index) {
    const q = questions[index];
    const isChecked = checked[index];
    const isCoding = q.type === 'coding';
    
    if (isCoding) {
      container.innerHTML = `
        <div class="question-card" id="qCard">
          <div class="question-number">Challenge ${index + 1} of ${questions.length}</div>
          <div class="question-text">${formatText(q.question)}</div>
          
          <div class="code-editor-container">
            <div class="code-editor-header">
              <div class="editor-dot red"></div>
              <div class="editor-dot yellow"></div>
              <div class="editor-dot green"></div>
              <div class="editor-lang-tag">${lang.name}</div>
            </div>
            <div class="code-editor-body">
              <div class="code-editor-lines" id="editorLines">
                ${(q.starterCode || '').split('\n').map((_, i) => `<div>${i + 1}</div>`).join('')}
              </div>
              <textarea 
                class="code-editor-input" 
                id="codeInput" 
                placeholder="Write your code here..."
                ${isChecked ? 'disabled' : ''}
              >${answers[index] !== -1 && typeof answers[index] === 'string' ? answers[index] : (q.starterCode || '')}</textarea>
            </div>
          </div>

          <div class="ai-tutor-container">
              <div class="ai-tutor-header">
                <div class="ai-tutor-title">
                  <span class="pulse-dot"></span>
                  AI Coding Tutor
                </div>
              </div>
              <div class="ai-tutor-actions">
                <button class="ai-action-btn" id="btn-hint" title="Get a hint">💡 Hint</button>
                <button class="ai-action-btn" id="btn-check" title="Check my code">🔍 Check</button>
                <button class="ai-action-btn" id="btn-answer" title="Show solution">🔓 Answer</button>
              </div>
              <div class="ai-chat-history" id="aiChatHistory">
                <div class="chat-msg ai">
                  <div class="msg-author">Tutor</div>
                  <div class="msg-content">Hello! I'm your AI tutor. Stuck on this challenge? Ask me anything or use the quick buttons above.</div>
                </div>
              </div>
              <div class="ai-chat-input-area">
                <input type="text" id="aiChatInput" class="ai-chat-input" placeholder="Ask a question...">
                <button class="ai-chat-send" id="btn-chat-send">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg>
                </button>
              </div>
            </div>

          ${isChecked ? `
            <div style="margin-top: var(--space-lg); padding: var(--space-md) var(--space-lg); border-radius: 12px; background: ${checkCodingAnswer(index) ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)'}; border: 1px solid ${checkCodingAnswer(index) ? 'rgba(16, 185, 129, 0.3)' : 'rgba(239, 68, 68, 0.3)'};">
              <strong style="color: ${checkCodingAnswer(index) ? 'var(--accent-green)' : 'var(--accent-red)'};">${checkCodingAnswer(index) ? '✅ Challenge Completed!' : '❌ Patterns Mismatched'}</strong>
              <p style="color: var(--text-secondary); font-size: 0.95rem; margin-top: var(--space-sm);">${formatText(q.explanation)}</p>
              ${!checkCodingAnswer(index) ? `
                <div class="solution-overlay">
                  <div style="font-size: 0.8rem; color: var(--text-tertiary); margin-bottom: 4px;">EXPECTED PATTERN:</div>
                  <div class="diff-content">${q.solution}</div>
                </div>
              ` : ''}
            </div>
          ` : ''}
        </div>
      `;

      const input = document.getElementById('codeInput');
      const lines = document.getElementById('editorLines');
      
      // AI Tutor Logic
      const btnHint = document.getElementById('btn-hint');
      const btnCheck = document.getElementById('btn-check');
      const btnAnswer = document.getElementById('btn-answer');
      const chatHistory = document.getElementById('aiChatHistory');
      const chatInput = document.getElementById('aiChatInput');
      const chatSend = document.getElementById('btn-chat-send');

      const appendMessage = (role, text) => {
        const msgDiv = document.createElement('div');
        msgDiv.className = `chat-msg ${role}`;
        msgDiv.innerHTML = `
          <div class="msg-author">${role === 'ai' ? 'Tutor' : 'You'}</div>
          <div class="msg-content">${formatText(text)}</div>
        `;
        chatHistory.appendChild(msgDiv);
        chatHistory.scrollTop = chatHistory.scrollHeight;
        return msgDiv;
      };

      const handleAIRequest = async (type, userQuery = '') => {
        const apiKey = state.getApiKey();
        if (!apiKey) {
          appendMessage('ai', "Please add your Gemini API Key in the dashboard settings first.");
          return;
        }

        const loadingMsg = appendMessage('ai', "Thinking...");
        loadingMsg.querySelector('.msg-content').innerHTML = '<div class="ai-loading"></div>';
        
        try {
          const response = await getAITutorResponse({
            language: lang.name,
            question: q.question,
            solution: q.solution,
            userCode: answers[index] !== -1 ? answers[index] : (q.starterCode || ''),
            type: type,
            userQuery: userQuery
          });
          
          loadingMsg.querySelector('.msg-content').innerHTML = formatText(response);
          gsap.fromTo(loadingMsg, { opacity: 0, y: 5 }, { opacity: 1, y: 0, duration: 0.4 });

          if (type === 'answer') {
            const applyBtn = document.createElement('button');
            applyBtn.className = 'btn btn-sm btn-secondary';
            applyBtn.style.marginTop = 'var(--space-md)';
            applyBtn.textContent = 'Apply Solution to Editor';
            applyBtn.onclick = () => {
              if (input) {
                input.value = q.solution;
                answers[index] = q.solution;
                const lineCount = q.solution.split('\n').length;
                lines.innerHTML = Array.from({length: Math.max(5, lineCount)}, (_, i) => `<div>${i + 1}</div>`).join('');
                nextBtn.disabled = false;
                applyBtn.remove();
              }
            };
            loadingMsg.querySelector('.msg-content').appendChild(applyBtn);
          }
        } catch (err) {
          loadingMsg.querySelector('.msg-content').innerHTML = "I couldn't reach the AI. Check your connection or API key.";
        }
      };

      if (btnHint) btnHint.onclick = () => { appendMessage('user', "I need a hint."); handleAIRequest('hint'); };
      if (btnCheck) btnCheck.onclick = () => { appendMessage('user', "Check my code."); handleAIRequest('check'); };
      if (btnAnswer) btnAnswer.onclick = () => { appendMessage('user', "Show me the answer."); handleAIRequest('answer'); };

      const sendChat = () => {
        const query = chatInput.value.trim();
        if (!query) return;
        appendMessage('user', query);
        chatInput.value = '';
        handleAIRequest('chat', query);
      };

      if (chatSend) chatSend.onclick = sendChat;
      if (chatInput) {
        chatInput.onkeypress = (e) => {
          if (e.key === 'Enter') sendChat();
        };
      }

      if (input && lines && !isChecked) {
        input.addEventListener('input', () => {
          answers[index] = input.value;
          const lineCount = input.value.split('\n').length;
          lines.innerHTML = Array.from({length: Math.max(5, lineCount)}, (_, i) => `<div>${i + 1}</div>`).join('');
          nextBtn.disabled = input.value.trim() === '';
        });
        
        // Tab key support
        input.addEventListener('keydown', (e) => {
          if (e.key === 'Tab') {
            e.preventDefault();
            const start = input.selectionStart;
            const end = input.selectionEnd;
            input.value = input.value.substring(0, start) + "    " + input.value.substring(end);
            input.selectionStart = input.selectionEnd = start + 4;
          }
        });
      }
    } else {
      // Legacy MCQ Rendering
      container.innerHTML = `
        <div class="question-card" id="qCard">
          <div class="question-number">Question ${index + 1} of ${questions.length}</div>
          <div class="question-text">${formatText(q.question)}</div>
          <div class="options-list">
            ${q.options.map((opt, i) => {
              let extraClass = '';
              if (isChecked) {
                if (i === q.correct) extraClass = 'correct';
                else if (i === answers[index] && i !== q.correct) extraClass = 'incorrect';
              } else if (answers[index] === i) {
                extraClass = 'selected';
              }
              return `
                <div class="option-item ${extraClass}" data-option="${i}" id="option-${index}-${i}">
                  <div class="option-marker">${String.fromCharCode(65 + i)}</div>
                  <span>${formatText(opt)}</span>
                </div>
              `;
            }).join('')}
          </div>
          ${isChecked ? `
            <div style="margin-top: var(--space-lg); padding: var(--space-md) var(--space-lg); border-radius: var(--radius-md); background: ${answers[index] === q.correct ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)'}; border: 1px solid ${answers[index] === q.correct ? 'rgba(16, 185, 129, 0.3)' : 'rgba(239, 68, 68, 0.3)'};">
              <strong style="color: ${answers[index] === q.correct ? 'var(--accent-green)' : 'var(--accent-red)'};">${answers[index] === q.correct ? '✅ Correct!' : '❌ Incorrect'}</strong>
              <p style="color: var(--text-secondary); font-size: 1rem; margin-top: var(--space-sm);">${formatText(q.explanation)}</p>
            </div>
          ` : ''}
        </div>
      `;

      if (!isChecked) {
        document.querySelectorAll('.option-item').forEach(opt => {
          opt.addEventListener('click', () => {
            const optIndex = parseInt(opt.dataset.option);
            answers[index] = optIndex;
            document.querySelectorAll('.option-item').forEach(o => o.classList.remove('selected'));
            opt.classList.add('selected');
            nextBtn.disabled = false;
          });
        });
      }
    }

    // Animate in
    gsap.fromTo('#qCard', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.3, ease: 'power2.out' });

    // Update progress
    progressText.textContent = `${index + 1} / ${questions.length}`;
    const progressFill = document.querySelector('.progress-bar-fill');
    if (progressFill) progressFill.style.width = `${((index + 1) / questions.length) * 100}%`;

    // Update buttons
    prevBtn.disabled = index === 0;
    
    if (isChecked) {
      nextBtn.textContent = index === questions.length - 1 ? 'See Results →' : 'Next →';
      nextBtn.disabled = false;
    } else {
      nextBtn.textContent = 'Check Answer';
      nextBtn.disabled = isCoding ? (answers[index] === -1 || answers[index].trim() === '') : (answers[index] === -1);
    }
  }

  function checkCodingAnswer(index) {
    const q = questions[index];
    const userCode = (answers[index] || '').toString().replace(/\s+/g, ' ').trim();
    const solution = q.solution.replace(/\s+/g, ' ').trim();
    return userCode.includes(solution);
  }

  nextBtn.addEventListener('click', () => {
    const q = questions[currentQ];
    const isCoding = q.type === 'coding';

    if (!checked[currentQ]) {
      // Check answer
      if (isCoding) {
        if (answers[currentQ] === -1 || answers[currentQ].trim() === '') return;
        checked[currentQ] = true;
        if (checkCodingAnswer(currentQ)) correct++;
      } else {
        if (answers[currentQ] === -1) return;
        checked[currentQ] = true;
        if (answers[currentQ] === q.correct) correct++;
      }
      renderQuestion(currentQ);
    } else if (currentQ < questions.length - 1) {
      // Next question
      currentQ++;
      renderQuestion(currentQ);
    } else {
      // Show results
      state.savePracticeScore(lang.id, correct, questions.length);
      showPracticeResults(lang, correct, questions.length, questions, answers, lessonIndex);
    }
  });

  prevBtn.addEventListener('click', () => {
    if (currentQ > 0) {
      currentQ--;
      renderQuestion(currentQ);
    }
  });

  renderQuestion(0);
}

function showPracticeResults(lang, correct, total, questions, answers, lessonIndex) {
  const percent = Math.round((correct / total) * 100);
  const container = document.getElementById('questionContainer');
  const actions = document.getElementById('quizActions');
  
  if (actions) actions.style.display = 'none';

  let message, color;
  if (percent >= 80) { message = 'Excellent Execution! 🚀'; color = 'var(--accent-green)'; }
  else if (percent >= 60) { message = 'Solid Progress! 🛠️'; color = 'var(--accent-cyan)'; }
  else if (percent >= 40) { message = 'Keep Coding! 💻'; color = 'var(--accent-orange)'; }
  else { message = 'Review & Re-code! 📚'; color = 'var(--accent-red)'; }

  container.innerHTML = `
    <div style="text-align: center; padding: var(--space-2xl) 0;">
      <div style="font-size: 3.5rem; font-weight: 900; color: ${color}; margin-bottom: var(--space-sm);">${percent}%</div>
      <div style="font-size: 1.5rem; font-weight: 700; margin-bottom: var(--space-sm);">${message}</div>
      <div style="color: var(--text-secondary); margin-bottom: var(--space-2xl);">${correct} out of ${total} challenges completed</div>
      
      <div style="display: flex; gap: var(--space-md); justify-content: center; flex-wrap: wrap;">
        <a class="btn btn-primary" href="#/practice/${lang.id}${lessonIndex !== null ? `/${lessonIndex}` : ''}" onclick="window.location.reload()" id="btn-retry-practice">Retry Challenges</a>
        <a class="btn btn-secondary" href="#/test/${lang.id}" id="btn-take-ai-test">Take Full Test →</a>
        <a class="btn btn-ghost" href="#/${lessonIndex !== null ? `lesson/${lang.id}/${lessonIndex}` : `language/${lang.id}`}" id="btn-back-to-language">Back to ${lessonIndex !== null ? 'Lesson' : lang.name}</a>
      </div>
    </div>
    
    <div style="margin-top: var(--space-2xl);">
      <h3 style="font-size: 1.1rem; font-weight: 700; margin-bottom: var(--space-lg);">Execution Breakdown</h3>
      ${questions.map((q, i) => {
        const isCoding = q.type === 'coding';
        const isCorrect = isCoding ? 
          (answers[i] || '').toString().replace(/\s+/g, ' ').trim().includes(q.solution.replace(/\s+/g, ' ').trim()) : 
          answers[i] === q.correct;
        
        return `
          <div class="breakdown-item ${isCorrect ? 'correct' : 'incorrect'}" style="margin-bottom: var(--space-md);">
            <div class="breakdown-number">${isCoding ? 'C' : 'Q'}${i + 1}</div>
            <div class="breakdown-content">
              <div class="breakdown-question">${formatText(q.question)}</div>
              <div class="breakdown-answer">
                ${isCoding ? `
                  <div class="diff-content" style="font-size: 0.8rem; margin: 8px 0;">
                    ${formatText(answers[i] || 'No code submitted')}
                  </div>
                  ${!isCorrect ? `<div style="font-size: 0.8rem; color: var(--accent-cyan); opacity: 0.8;">Suggested: ${q.solution}</div>` : ''}
                ` : `
                  Your answer: ${formatText(q.options[answers[i]]) || 'Not answered'} 
                  ${!isCorrect ? `<br><strong>Correct: ${formatText(q.options[q.correct])}</strong>` : ''}
                `}
              </div>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;

  animateFadeInUp('.breakdown-item', 0.2);
}
