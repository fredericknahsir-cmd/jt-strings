const message = document.getElementById("message");
const report = document.getElementById("report");
const analyze = document.getElementById("analyze");
const keyword = document.getElementById("keyword");
const replacement = document.getElementById("replacement");

function analyzeMessage() {
    const text = message.value;
    const clean = text.trim();
    const upper = clean.toUpperCase();
    const lower = clean.toLowerCase();
    const preview = clean.substring(0, 4);
    const firstFour = clean.substring(0, 4);

    const keywordText = keyword.value.trim();
    const term = keywordText.toLowerCase();
    const found = term !== "" && lower.includes(term);
    const firstIndex = term ? lower.indexOf(term) : -1;
    const lastIndex = term ? lower.lastIndexOf(term) : -1;
    const urgent = upper.startsWith("URGENT:");
    const question = clean.endsWith("?");

    const replacementText = replacement.value;
    const edited = keywordText ? clean.replace(keywordText, replacementText) : clean;
    const editedAll = keywordText
        ? clean.split(keywordText).join(replacementText)
        : clean;
    const words = clean ? clean.split(/\s+/) : [];

    report.textContent = `Message: ${text}
Characters: ${text.length}
First character: ${text.charAt(0)}

Cleaned: ${clean}
Cleaned length: ${clean.length}
Uppercase: ${upper}
Lowercase: ${lower}
Preview: ${preview}
First four: ${firstFour}

Keyword found: ${found}
First matching index: ${firstIndex}
Last matching index: ${lastIndex}
Urgent message: ${urgent}
Ends with question mark: ${question}

First replacement: ${edited}
All replacements: ${editedAll}
Word count: ${words.length}`;
}

analyze.addEventListener("click", analyzeMessage);

for (let i = 0; i < words.length; i++) {
    console.log(`${i}: ${words[i]}`);
}

const ticket = String(clean.length).padStart(4, "0");
const divider = "-".repeat(20);
const last = clean.at(-1) ?? "";
