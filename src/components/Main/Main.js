import { useState } from 'react';

const Main = () => {
  const [inputText, setInputText] = useState('');

  const letterCount = inputText.length;

  const onChangeInput = (event) => {
    setInputText(event.target.value);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center px-4">
      <div className="w-full max-w-md rounded-2xl bg-white shadow-2xl p-8">
        <h1 className="text-2xl font-bold text-gray-800 text-center mb-6">
          Letter Counter
        </h1>

        <input
          type="text"
          placeholder="Enter the letters"
          value={inputText}
          onChange={onChangeInput}
          className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-700 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-300"
        />

        {inputText.length > 0 && (
          <div className="mt-5 rounded-lg bg-purple-100 p-4 text-center">
            <p className="text-lg font-semibold text-purple-700">
              No of letters: {letterCount}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Main;