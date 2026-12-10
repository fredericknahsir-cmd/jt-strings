const message = document.getElementById("message");
const report = document.getElementById("report");
const analyze = document.getElementById("analyze");

function analyzeMessage() {
    const text = message.value;
    report.textContent = `Message: ${text}
    Characters: ${text.length}
    First character: ${text.charAt(0)}`;
};

analyze.addEventListener("click", analyzeMessage);

const clean = text.trim();
const upper = clean.toUpperCase();
const lower = clean.toLowerCase();
const preview = clean.substring(0, 4);

Cleaned: ${clean}
Cleaned length: ${clean.length}
Uppercase: ${upper}
Lowercase: ${lower}
Preview: ${preview}
First four: ${firstFour}

const keyword = document.getElementById("keyword").value.trim();
const term = keyword.toLowerCase();
const found = term !== "" && lower.includes(term);
const firstIndex = term ? lower.indexOf(term) : -1;
const lastIndex = term ? lower.lastIndexOf(term) : -1;
const urgent = upper.startsWith("URGENT:");
const question = clean.endsWith("?");

Keyword found: ${found}
First matching index: ${firstIndex}
Last matching index: ${lastIndex}
Urgent message: ${urgent}
Ends with question mark: ${question}

const replacement = document.getElementById("replacement").value;
const edited = keyword ? clean.replace(keyword, replacement) : clean;
const editedAll = keyword ? clean.split(/\s+/);

First replacment: ${edited}
All replacements: ${editedAll}
Word count: ${wordas.length}