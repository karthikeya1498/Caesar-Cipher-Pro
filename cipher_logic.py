import string
import collections
import os

ENGLISH_FREQ = 'ETAOINSHRDLCUMWFGYPBVKJXQZ'

def caesar_cipher(text, shift, encrypt=True, custom_alphabet=None):
    """
    Encrypts or decrypts text using the Caesar cipher algorithm.
    """
    if not text:
        return ""
    
    if not encrypt:
        shift = -shift

    if custom_alphabet is None:
        custom_alphabet = string.ascii_lowercase

    alphabet_length = len(custom_alphabet)
    result = []
    
    for char in text:
        if char.lower() in custom_alphabet:
            is_upper = char.isupper()
            base_index = custom_alphabet.index(char.lower())
            
            # Automatic modulo handling
            shifted_index = (base_index + shift) % alphabet_length
            shifted_char = custom_alphabet[shifted_index]
            
            # Case preservation
            if is_upper:
                result.append(shifted_char.upper())
            else:
                result.append(shifted_char)
        else:
            # Non-alphabet character handling
            result.append(char)
            
    return "".join(result)


def brute_force_decrypt(text, custom_alphabet=None):
    """
    Returns all possible decryptions for the given text.
    """
    if custom_alphabet is None:
        custom_alphabet = string.ascii_lowercase
        
    alphabet_length = len(custom_alphabet)
    results = []
    for shift in range(1, alphabet_length):
        results.append((shift, caesar_cipher(text, shift, encrypt=False, custom_alphabet=custom_alphabet)))
    return results


def frequency_analysis(text):
    """
    Analyzes letter frequencies and suggests possible shifts.
    """
    # Count only alphabetical characters
    clean_text = [char.lower() for char in text if char.isalpha()]
    if not clean_text:
        return "Not enough alphabetical text for frequency analysis.", []
        
    counts = collections.Counter(clean_text)
    total_letters = sum(counts.values())
    
    # Calculate frequencies
    freqs = {char: (count / total_letters) * 100 for char, count in counts.items()}
    
    # Sort characters by frequency (descending)
    sorted_chars = sorted(freqs.keys(), key=lambda k: freqs[k], reverse=True)
    
    if not sorted_chars:
        return "Could not perform frequency analysis.", []
        
    most_common_char = sorted_chars[0]
    
    # Try mapping the most common character to 'E' (most common in English)
    suggestions = []
    target_char = 'e'
    shift = (ord(most_common_char) - ord(target_char)) % 26
    
    analysis_text = "Letter Frequencies:\n"
    for char in sorted_chars:
        analysis_text += f"'{char.upper()}': {freqs[char]:.2f}%\n"
        
    analysis_text += f"\nMost common letter is '{most_common_char.upper()}'.\n"
    analysis_text += f"In English, 'E' is the most common letter.\n"
    analysis_text += f"Suggested Shift: {shift} (assuming '{most_common_char.upper()}' maps to 'E')"
    
    return analysis_text, [(shift, caesar_cipher(text, shift, encrypt=False))]


def vigenere_cipher(text, key, encrypt=True):
    """
    Encrypts or decrypts text using the Vigenere cipher (for comparison).
    """
    if not key:
        return text
        
    key = key.lower()
    key_length = len(key)
    key_as_int = [ord(i) - 97 for i in key]
    
    result = []
    key_idx = 0
    
    for char in text:
        if char.isalpha():
            is_upper = char.isupper()
            base = 65 if is_upper else 97
            char_idx = ord(char) - base
            
            shift = key_as_int[key_idx % key_length]
            if not encrypt:
                shift = -shift
                
            shifted_char = chr((char_idx + shift) % 26 + base)
            result.append(shifted_char)
            key_idx += 1
        else:
            result.append(char)
            
    return "".join(result)


def rot13(text):
    """
    Encrypts or decrypts text using ROT13 (for comparison).
    """
    return caesar_cipher(text, 13, encrypt=True)


def process_file(input_path, output_path, shift, encrypt=True, custom_alphabet=None):
    """
    Reads a file, encrypts/decrypts its contents, and writes to an output file.
    """
    if not os.path.exists(input_path):
        raise FileNotFoundError(f"Input file not found: {input_path}")
        
    with open(input_path, 'r', encoding='utf-8') as f:
        content = f.read()
        
    processed_content = caesar_cipher(content, shift, encrypt, custom_alphabet)
    
    with open(output_path, 'w', encoding='utf-8') as f:
        f.write(processed_content)
        
    return True
