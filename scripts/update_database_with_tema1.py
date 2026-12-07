# -*- coding: utf-8 -*-
"""
Integrate Tema 1 linguistic rules and quiz bank into knowledge_base_complete.json and data.js.
"""
import json
import os

with open('data/tema_1_linguistic_rules.json', 'r', encoding='utf-8') as f:
    tema_1_rules = json.load(f)

with open('data/tema_1_quiz.json', 'r', encoding='utf-8') as f:
    tema_1_quiz = json.load(f)

with open('data/knowledge_base_complete.json', 'r', encoding='utf-8') as f:
    kb = json.load(f)

# Update topic 1 metadata and content
for t in kb['topics']:
    if t['id'] == 1:
        t['linguistic_rules'] = tema_1_rules
        t['linguistic_rules_count'] = len(tema_1_rules)
        t['quiz_bank'] = tema_1_quiz
        t['quiz_bank_count'] = len(tema_1_quiz)
        break

kb['tema_1_linguistic_rules'] = tema_1_rules
kb['tema_1_quiz'] = tema_1_quiz

with open('data/knowledge_base_complete.json', 'w', encoding='utf-8') as f:
    json.dump(kb, f, ensure_ascii=False, indent=2)

print("Updated data/knowledge_base_complete.json with Tema 1 linguistic rules and quiz bank.")

# Update data.js
js_content = "window.DGT_DATA = " + json.dumps(kb, ensure_ascii=False) + ";\n"
with open('data.js', 'w', encoding='utf-8') as f:
    f.write(js_content)

print(f"Updated data.js (size: {os.path.getsize('data.js')} bytes).")
