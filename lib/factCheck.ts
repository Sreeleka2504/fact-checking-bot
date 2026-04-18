export async function factCheck(query: string) {
  try {
    const queryLower = query.toLowerCase();

    // ✅ STEP 0: HANDLE UNCERTAIN QUESTIONS (EARLY EXIT)
    const uncertainKeywords = [
      "best", "better", "worst",
      "good", "bad",
      "future", "will",
      "opinion"
    ];

    if (uncertainKeywords.some(word => queryLower.includes(word))) {
      return {
        claim: query,
        verdict: "⚠️ Uncertain",
        explanation: "This is subjective or opinion-based and cannot be verified as a factual claim.",
        source: ""
      };
    }

    // 🔍 STEP 1: Search Wikipedia (get correct title)
    const searchRes = await fetch(
      `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(query)}&format=json&origin=*`
    );

    const searchData = await searchRes.json();
    const title = searchData?.query?.search?.[0]?.title;

    if (!title) {
      return {
        claim: query,
        verdict: "⚠️ Uncertain",
        explanation: "Try rephrasing your question for better accuracy.",
        source: ""
      };
    }

    // 📄 STEP 2: Fetch summary
    const res = await fetch(
      `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`
    );

    const data = await res.json();
    const summary =
      data.extract || "Try rephrasing your question for better accuracy.";

    // 🔍 STEP 3: FILTER RELEVANT SENTENCES
    const sentences = summary.split(". ");
    const queryWords = queryLower.replace(/[^\w\s]/g, "").split(" ");

    const relevantSentences = sentences.filter((sentence: string) => {
      return queryWords.some(word =>
        sentence.toLowerCase().includes(word)
      );
    });

    const explanation =
      relevantSentences.length > 0
        ? relevantSentences.join(". ") + "."
        : summary;

    // 🔥 STEP 4: IMPROVED FACT CHECK LOGIC (GENERIC)
    let verdict = "⚠️ Uncertain";

    const summaryLower = summary.toLowerCase();

    // ✅ Calculate match score
    let match = 0;

    queryWords.forEach((word) => {
      if (summaryLower.includes(word)) match++;
    });

    const matchRatio = match / queryWords.length;

    // 🔹 TRUE: high match
    if (matchRatio >= 0.6) {
      verdict = "✅ Likely True";
    }

    // 🔹 FALSE: low match BUT summary exists
    else if (matchRatio <= 0.2 && summaryLower.length > 0) {
      verdict = "❌ Likely False";
    }

    // 🔹 UNCERTAIN: medium match
    else {
      verdict = "⚠️ Uncertain";
    }

    return {
      claim: query,
      verdict,
      explanation,
      source: data.content_urls?.desktop?.page || "",
    };
  } catch (error) {
    return {
      claim: query,
      verdict: "⚠️ Error",
      explanation: "Something went wrong. Try again.",
      source: "",
    };
  }
}