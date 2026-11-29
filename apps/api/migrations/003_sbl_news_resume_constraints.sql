-- Migration: 003_sbl_news_resume_constraints.sql
-- Purpose: Extend public.resume_chunks badge_label and project_id CHECK constraints
--          to support SBL News ('[Project: SBL News]', 'sbl-news').

ALTER TABLE public.resume_chunks
  DROP CONSTRAINT IF EXISTS resume_chunks_badge_label_check,
  ADD CONSTRAINT resume_chunks_badge_label_check CHECK (
    badge_label IN (
      '[Work: Orani Suhay Foundation]',
      '[Work: DACON Corp]',
      '[Project: SBL News]',
      '[Project: FitQuest]',
      '[Education: BPSU]',
      '[Certifications]'
    )
  );

ALTER TABLE public.resume_chunks
  DROP CONSTRAINT IF EXISTS resume_chunks_project_id_check,
  ADD CONSTRAINT resume_chunks_project_id_check CHECK (
    project_id IN ('suhaycore', 'dan', 'sbl-news', 'fitquest') OR project_id IS NULL
  );
