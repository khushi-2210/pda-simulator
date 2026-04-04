# Pushdown Automata Simulator

An interactive web-based simulator for visualizing the working of a Pushdown Automaton (PDA).  
This project helps users understand how stack operations and transitions are used to recognize context-free languages.

---

## 🚀 Features

- 🎯 User-defined PDA transitions
- 📥 Custom input string support
- 📚 Stack visualization (push & pop operations)
- 🔄 Step-by-step execution with animation
- 📍 Current state tracking
- 🔍 Input tracking (processed & remaining string)
- 📝 Transition history display
- ⚡ Instant accept/reject result

---

## 🧠 How It Works

The simulator processes an input string using a defined set of transitions.

At each step:
- It checks the **current state**, **input symbol**, and **top of stack**
- Applies the corresponding transition rule
- Performs **push/pop operations** on the stack
- Moves to the next state

The string is:
- ✅ **Accepted** if the stack returns to the initial symbol (Z)
- ❌ **Rejected** if no valid transition exists or stack condition fails

---

## 🏗️ Tech Stack

- **Frontend:** React (Vite)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Logic:** Custom PDA simulation engine

---

## 📦 Project Structure

