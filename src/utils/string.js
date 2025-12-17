export default function truncateByWords(str, numWords) {
    if (!str) return "";

    const words = str.split(" ");

    if (words.length <= numWords) {
        return str;
    }

    return words.slice(0, numWords).join(" ") + "...";
}
