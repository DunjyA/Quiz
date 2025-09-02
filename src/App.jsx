import { useEffect, useState } from 'react';
import { Routes, Route, BrowserRouter } from 'react-router-dom';
import Header from './components/Header';
import Question from './components/Question';
import { UserProvider } from './components/UserContext';
import Results from './components/Results';
import UserForm from './components/UserForm';
import './App.css';
import './css/style.css';

function App() {
  const [currentQuestionIndex, useCurrentQuestionIndex] = useState(0);
  const [answers, useAnswers] = useState([]);
  const [userName, useUserName] = useState('');
  const [element, useElement] = useState('');
  const [artwork, useArtwork] = useState(null);

  const resetQuizStates = () => {
    useArtwork(null);
    useElement('');
    useAnswers([]);
    useCurrentQuestionIndex(0);
  };

  const questions = [
    {
      question: "What's is your favorite color?",
      options: ['Red 🔴', 'Blue 🔵', 'Green 🟢', 'Yellow 🟡'],
    },
    {
      question: "What's your favorite food?",
      options: ['Donut 🍩', 'Sushi 🍣', 'Hotdog 🌭', 'Sandwithch 🥪'],
    },
    {
      question: "What's your favorite animal?",
      options: ['Dog 🐶', 'Cat 🐱', 'Horse 🐎', 'Koala 🐨'],
    },
    {
      question: "What's your favorite hobby?",
      options: ['Football ⚽', 'Tennis 🎾', 'Basketball 🏀', 'Swimming 🏊'],
    },
    {
      question: "What's your favorite holiday?",
      options: [
        'New Year 🎉',
        'Christmas 🎅',
        'Easter 🐇',
        'Your birthday 🎂🎁🎈',
      ],
    },
  ];

  const keywords = {
    Flame: 'Flame',
    Ocean: 'Ocean',
    Earth: 'Earth',
    Sky: 'Sky',
    Destiny: 'Destiny',
    Love: 'Love',
  };

  const elements = {
    'Red 🔴': 'Flame',
    'Blue 🔵': 'Ocean',
    'Green 🟢': 'Earth',
    'Yellow 🟡': 'Sky',
    'New Year 🎉': 'Destiny',
    'Christmas 🎅': 'Flame',
    'Easter 🐇': 'Ocean',
    'Your birthday 🎂🎁🎈': 'Earth',
    'Football ⚽': 'Love',
    'Tennis 🎾': 'Sky',
    'Basketball 🏀': 'Destiny',
    'Swimming 🏊': 'Flame',
    'Dog 🐶': 'Ocean',
    'Cat 🐱': 'Earth',
    'Horse 🐎': 'Love',
    'Koala 🐨': 'Sky',
    'Donut 🍩': 'Flame',
    'Sushi 🍣': 'Earth',
    'Hotdog 🌭': 'Destiny',
    'Sandwithch 🥪': 'Sky',
  };

  function handleAnswer(answer) {
    useAnswers([...answers, answer]);
    useCurrentQuestionIndex(currentQuestionIndex + 1);
  }

  function handleUserFormSubmit(name) {
    useUserName(name);
  }

  function determineElement(answers) {
    const counts = {};
    answers.forEach(function (answer) {
      const element = elements[answer];
      counts[element] = (counts[element] || 0) + 1;
    });
    return Object.keys(counts).reduce(function (a, b) {
      return counts[a] > counts[b] ? a : b;
    });
  }

  async function fetchArtwork(keyword) {
    try {
      const url = `https://collectionapi.metmuseum.org/public/collection/v1/search?hasImages=true&q=${keyword}`;
      const response = await fetch(url);
      const data = await response.json();

      if (!data.objectIDs || data.objectIDs.length === 0) {
        console.log('No artwork found for this keyword');
        return null;
      }

      const randomIndex = Math.floor(
        Math.random() * Math.min(10, data.objectIDs.length)
      );
      const objectID = data.objectIDs[randomIndex];

      const urlTwo = `https://collectionapi.metmuseum.org/public/collection/v1/objects/${objectID}`;
      const responseTwo = await fetch(urlTwo);
      const dataTwo = await responseTwo.json();

      console.log('Artwork data: ', dataTwo);

      if (dataTwo && dataTwo.primaryImage) {
        useArtwork(dataTwo);
      }

      return dataTwo;
    } catch (error) {
      console.error('Error fetching artwork:', error);
    }
  }

  useEffect(() => {
    if (currentQuestionIndex === questions.length) {
      const selectedElement = determineElement(answers);
      useElement(selectedElement);
      fetchArtwork(keywords[selectedElement]);
    }
  }, [currentQuestionIndex]);

  return (
    <BrowserRouter>
      <div>
        <UserProvider>
          <Header />
          <Routes>
            <Route
              path="/"
              element={
                <UserForm
                  onSubmit={handleUserFormSubmit}
                  onResetQuiz={resetQuizStates}
                />
              }
            />
            <Route
              path="/quiz"
              element={
                currentQuestionIndex < questions.length ? (
                  <Question
                    question={questions[currentQuestionIndex].question}
                    options={questions[currentQuestionIndex].options}
                    onAnswer={handleAnswer}
                  />
                ) : (
                  <Results element={element} artwork={artwork} />
                )
              }
            />
          </Routes>
        </UserProvider>
      </div>
    </BrowserRouter>
  );
}

export default App;
