import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { EXPERIENCE_ENTRIES } from "@/data/resume";

describe("005-bento-grid-experience: ExperienceSection Bento Grid", () => {
  it("US1: renders a responsive 12-column Bento Grid with 7+5 / 5+7 pairing, outbound links, and preserves callbacks", async () => {
    const user = userEvent.setup();
    const onOpenCaseStudy = vi.fn();
    const onAskAiAboutProject = vi.fn();

    render(
      <ExperienceSection
        onOpenCaseStudy={onOpenCaseStudy}
        onAskAiAboutProject={onAskAiAboutProject}
      />,
    );

    const grid = screen.getByTestId("experience-bento-grid");
    expect(grid.className).toContain("grid");
    expect(grid.className).toContain("grid-cols-1");
    expect(grid.className).toContain("lg:grid-cols-12");

    const sblCard = document.getElementById("card-project-sbl-news");
    const suhayCard = document.getElementById("card-work-suhay");
    const danCard = document.getElementById("card-work-dacon");
    const fitquestCard = document.getElementById("card-project-fitquest");

    expect(sblCard).not.toBeNull();
    expect(suhayCard).not.toBeNull();
    expect(danCard).not.toBeNull();
    expect(fitquestCard).not.toBeNull();

    expect(sblCard!.className).toContain("lg:col-span-7");
    expect(sblCard!.className).toContain("lg:row-span-1");

    expect(suhayCard!.className).toContain("lg:col-span-5");
    expect(suhayCard!.className).toContain("lg:row-span-1");

    expect(danCard!.className).toContain("lg:col-span-5");
    expect(danCard!.className).toContain("lg:row-span-1");

    expect(fitquestCard!.className).toContain("lg:col-span-7");
    expect(fitquestCard!.className).toContain("lg:row-span-1");

    // Verify DOM source order matches SBL News -> SuhayCore -> DAN -> FitQuest
    const cardIds = Array.from(grid.children).map((el) => el.id);
    expect(cardIds).toEqual([
      "card-project-sbl-news",
      "card-work-suhay",
      "card-work-dacon",
      "card-project-fitquest",
    ]);

    // Verify conditional outbound links render only for SBL News
    const sblLiveLink = within(sblCard!).getByRole("link", { name: /Live Deployment/i });
    const sblRepoLink = within(sblCard!).getByRole("link", { name: /GitHub Repo/i });
    expect(sblLiveLink).toHaveAttribute("href", "https://sbl-news.vercel.app/");
    expect(sblLiveLink).toHaveAttribute("target", "_blank");
    expect(sblLiveLink).toHaveAttribute("rel", "noopener noreferrer");
    expect(sblRepoLink).toHaveAttribute("href", "https://github.com/xZept/SBLNews");
    expect(sblRepoLink).toHaveAttribute("target", "_blank");
    expect(sblRepoLink).toHaveAttribute("rel", "noopener noreferrer");

    for (const card of [suhayCard!, danCard!, fitquestCard!]) {
      expect(within(card).queryByRole("link", { name: /Live Deployment/i })).toBeNull();
      expect(within(card).queryByRole("link", { name: /GitHub Repo/i })).toBeNull();
    }

    // Verify interactive callbacks fire with the expected entry
    await user.click(within(sblCard!).getByRole("button", { name: /View Case Study/i }));
    expect(onOpenCaseStudy).toHaveBeenCalledWith(EXPERIENCE_ENTRIES[0]);

    await user.click(within(suhayCard!).getByRole("button", { name: /View Case Study/i }));
    expect(onOpenCaseStudy).toHaveBeenCalledWith(EXPERIENCE_ENTRIES[1]);

    await user.click(within(danCard!).getByRole("button", { name: /Ask AI about this/i }));
    expect(onAskAiAboutProject).toHaveBeenCalledWith(EXPERIENCE_ENTRIES[2]);

    await user.click(within(fitquestCard!).getByRole("button", { name: /View Case Study/i }));
    expect(onOpenCaseStudy).toHaveBeenCalledWith(EXPERIENCE_ENTRIES[3]);
  });

  it("US2: enforces min-w-0 max-w-full overflow-hidden, fixed aspect-video object-contain media stages, and image fallback", () => {
    render(
      <ExperienceSection
        onOpenCaseStudy={vi.fn()}
        onAskAiAboutProject={vi.fn()}
      />,
    );

    const cardIds = [
      "card-project-sbl-news",
      "card-work-suhay",
      "card-work-dacon",
      "card-project-fitquest",
    ];
    for (const id of cardIds) {
      const card = document.getElementById(id)!;
      expect(card.className).toContain("min-w-0");
      expect(card.className).toContain("max-w-full");
      expect(card.className).toContain("overflow-hidden");
    }

    for (const entry of EXPERIENCE_ENTRIES) {
      const stage = screen.getByTestId(`bento-media-stage-${entry.id}`);
      expect(stage.className).toContain("aspect-video");
      expect(stage.className).toContain("min-w-0");
      expect(stage.className).toContain("max-w-full");
      expect(stage.className).toContain("overflow-hidden");
      expect(stage.className).not.toContain("aspect-[16/10]");

      const img = within(stage).getByAltText(`${entry.title} visual preview`);
      expect(img.className).toContain("object-contain");
      expect(img.className).not.toContain("object-cover");
      expect(img.getAttribute("src")).toContain(
        entry.previewImage.replace("/images/projects/", ""),
      );
    }

    const sblStage = screen.getByTestId("bento-media-stage-sbl-news");
    const sblImg = within(sblStage).getByAltText(
      "SBL News — AI-Powered Sports-Science Research Hub visual preview",
    );
    fireEvent.error(sblImg);
    expect(within(sblStage).getByText("Preview unavailable")).toBeInTheDocument();
  });

  it("US3: reserves shadow-clearance padding and preserves Neo-Brutalist borders, shadows, and highlight rings", () => {
    render(
      <ExperienceSection
        onOpenCaseStudy={vi.fn()}
        onAskAiAboutProject={vi.fn()}
      />,
    );

    const grid = screen.getByTestId("experience-bento-grid");
    expect(grid.className).toContain("pb-2");
    expect(grid.className).toContain("pr-1");

    const cardIds = [
      "card-project-sbl-news",
      "card-work-suhay",
      "card-work-dacon",
      "card-project-fitquest",
    ];
    for (const id of cardIds) {
      const card = document.getElementById(id)!;
      expect(card.className).toContain("border-2");
      expect(card.className).toContain("border-[#0F172A]");
      expect(card.className).toContain("shadow-[4px_4px_0px_#0F172A]");
      expect(card.className).toContain("data-[highlighted=true]:ring-4");
      expect(card.className).toContain("data-[highlighted=true]:ring-[#38BDF8]");
    }
  });
});
