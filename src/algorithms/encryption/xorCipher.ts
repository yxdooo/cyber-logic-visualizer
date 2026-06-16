export interface CharBitState {
  id: string;
  char: string;         // Current character (Input, Key, or Result)
  binary: string;       // 8-bit binary representation (e.g.: 01001001)
  isProcessing: boolean; // Is currently being processed?
  isXorDone: boolean;    // Is XOR operation complete?
}

export interface EncryptionFrame {
  inputChars: CharBitState[];
  keyChars: CharBitState[];
  resultChars: CharBitState[];
  currentTextIndex: number; // Current character index
  stepDescription: string;  // Step description for the terminal log
}

export function generateXorCipherFrames(inputText: string, keyText: string): EncryptionFrame[] {
  const frames: EncryptionFrame[] = [];
  
  // Assign default character if key is empty
  const key = keyText || "K";
  
  // Helper function: Converts character to 8-bit binary string
  const toBinary = (char: string) => char.charCodeAt(0).toString(2).padStart(8, '0');

  // Create Initial State
  const initInput = () => inputText.split('').map((c, i) => ({
    id: `in-${i}-${c}`, char: c, binary: toBinary(c), isProcessing: false, isXorDone: false
  }));
  
  const initKey = () => inputText.split('').map((_, i) => {
    const kChar = key[i % key.length];
    return { id: `key-${i}-${kChar}`, char: kChar, binary: toBinary(kChar), isProcessing: false, isXorDone: false };
  });

  const initResult = () => inputText.split('').map((_, i) => ({
    id: `res-${i}`, char: '?', binary: '00000000', isProcessing: false, isXorDone: false
  }));

  let currentInput = initInput();
  let currentKey = initKey();
  let currentResult = initResult();

  // Frame 1: Initial state
  frames.push({
    inputChars: [...currentInput],
    keyChars: [...currentKey],
    resultChars: [...currentResult],
    currentTextIndex: -1,
    stepDescription: "Ready to start encryption. Text and Key are converted to bits."
  });

  // Generate XOR operations step-by-step for each character
  for (let i = 0; i < inputText.length; i++) {
    // Frame 2: ith character selected, processing starts
    currentInput = currentInput.map((c, idx) => idx === i ? { ...c, isProcessing: true } : c);
    currentKey = currentKey.map((k, idx) => idx === i ? { ...k, isProcessing: true } : k);
    
    frames.push({
      inputChars: JSON.parse(JSON.stringify(currentInput)),
      keyChars: JSON.parse(JSON.stringify(currentKey)),
      resultChars: JSON.parse(JSON.stringify(currentResult)),
      currentTextIndex: i,
      stepDescription: `Comparing character "${currentInput[i].char}" with key character "${currentKey[i].char}".`
    });

    // XOR Calculation
    const inputCharCode = inputText.charCodeAt(i);
    const keyCharCode = key[i % key.length].charCodeAt(0);
    const encryptedCharCode = inputCharCode ^ keyCharCode;
    const encryptedChar = String.fromCharCode(encryptedCharCode);

    // Frame 3: XOR operation finished, result produced
    currentInput = currentInput.map((c, idx) => idx === i ? { ...c, isProcessing: false, isXorDone: true } : c);
    currentKey = currentKey.map((k, idx) => idx === i ? { ...k, isProcessing: false, isXorDone: true } : k);
    currentResult = currentResult.map((r, idx) => idx === i ? {
      ...r,
      char: encryptedCharCode < 32 ? '•' : encryptedChar, // Unprintable character protection
      binary: encryptedCharCode.toString(2).padStart(8, '0'),
      isXorDone: true
    } : r);

    frames.push({
      inputChars: JSON.parse(JSON.stringify(currentInput)),
      keyChars: JSON.parse(JSON.stringify(currentKey)),
      resultChars: JSON.parse(JSON.stringify(currentResult)),
      currentTextIndex: i,
      stepDescription: `${inputCharCode} ^ ${keyCharCode} = ${encryptedCharCode}. New character generated.`
    });
  }

  // Final Frame
  frames.push({
    inputChars: JSON.parse(JSON.stringify(currentInput)),
    keyChars: JSON.parse(JSON.stringify(currentKey)),
    resultChars: JSON.parse(JSON.stringify(currentResult)),
    currentTextIndex: inputText.length,
    stepDescription: "Encryption complete."
  });

  return frames;
}
