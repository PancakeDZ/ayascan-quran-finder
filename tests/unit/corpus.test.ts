import canonicalCorpus from "../../app/data/quran-simple-imlaai.json";
import quranData from "../../app/data/quran.json";
import { describe, expect, it } from "vitest";

type Verse = {
  surahNumber: number | null;
  surahLatin: string;
  surahArabic: string;
  ayah: number;
  arabic: string;
  translation: string;
};

type SourceSurah = {
  number: number | null;
  name?: string;
  arabicName?: string;
  arabic?: string;
  transliteration?: string;
  latinName?: string;
  englishName?: string;
  ayahs: Array<{
    number: number;
    text: string;
  }>;
};

type SourceCorpus = {
  surahs: SourceSurah[];
};

const verses: Verse[] = quranData;
const source: SourceCorpus = canonicalCorpus;

describe("Quran corpus integrity", () => {
  it("contains 6,348 entries: 6,236 numbered verses and 112 opening basmalas", () => {
    expect(verses).toHaveLength(6348);
    expect(verses.filter(({ ayah }) => ayah > 0)).toHaveLength(6236);
    expect(verses.filter(({ ayah }) => ayah === 0)).toHaveLength(112);
  });

  it("has exactly one ayah 0 for each surah with an opening basmala", () => {
    const expectedSurahNumbers = Array.from(
      { length: 113 },
      (_, index) => index + 2,
    ).filter((surahNumber) => surahNumber !== 9);
    const actualSurahNumbers = verses
      .filter(({ ayah }) => ayah === 0)
      .map(({ surahNumber }) => surahNumber)
      .filter((surahNumber): surahNumber is number => surahNumber !== null)
      .sort((left, right) => left - right);

    expect(actualSurahNumbers).toEqual(expectedSurahNumbers);
  });

  it("contains valid, unique references and non-empty Arabic text", () => {
    const invalidVerses = verses.filter(
      ({ surahNumber, ayah, surahArabic, arabic, surahLatin, translation }) =>
        !Number.isInteger(surahNumber) ||
        surahNumber === null ||
        surahNumber < 1 ||
        surahNumber > 114 ||
        !Number.isInteger(ayah) ||
        ayah < 0 ||
        typeof surahArabic !== "string" ||
        surahArabic.trim().length === 0 ||
        typeof arabic !== "string" ||
        arabic.trim().length === 0 ||
        typeof surahLatin !== "string" ||
        typeof translation !== "string",
    );
    const references = verses.map(
      ({ surahNumber, ayah }) => `${surahNumber}:${ayah}`,
    );

    expect(invalidVerses).toEqual([]);
    expect(new Set(references).size).toBe(verses.length);
  });

  it("matches every source record without loss or modification", () => {
    const sourceVerses: Verse[] = source.surahs.flatMap((surah) =>
      surah.ayahs.map((ayah) => ({
        surahNumber: surah.number ?? null,
        surahLatin:
          surah.transliteration ||
          surah.latinName ||
          surah.englishName ||
          "",
        surahArabic:
          surah.name || surah.arabicName || surah.arabic || "",
        ayah: ayah.number,
        arabic: ayah.text,
        translation: "",
      })),
    );

    expect(verses).toHaveLength(sourceVerses.length);
    sourceVerses.forEach((sourceVerse, index) => {
      expect(verses[index]).toEqual(sourceVerse);
    });
  });
});
