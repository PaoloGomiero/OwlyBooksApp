import { describe, it, expect, vi, beforeEach } from "vitest";
import axios from "axios";
import { getBookDetails } from "../src/api/bookService.js";

vi.mock("axios");

beforeEach(() => {
  vi.clearAllMocks();
});

describe("getBookDetails", () => {
  it("should be a function", () => {
    expect(typeof getBookDetails).toBe("function");
  });

  it("should return a book details object", async () => {
    axios.get.mockResolvedValue({
      data: {
        title: "Detail Book",
        authors: [{ name: "Jane Doe" }],
        first_publish_date: "2001"
      }
    });

    const result = await getBookDetails("/works/OL45883W");

    expect(result).toBeTypeOf("object");
    expect(result.title).toBe("Detail Book");
    expect(result.authors[0].name).toBe("Jane Doe");
    expect(result.first_publish_date).toBe("2001");
  });
});
