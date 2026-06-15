---
title: "Building FunderReady"
date: 2026-06-08
summary: "How I'm building a multi-stage Claude pipeline to review funding applications."
tags: ["AI", "Next.js", "Supabase"]
cover: "/images/blog/building-funderready/cover.jpg"
coverAlt: "FunderReady dashboard"
draft: true
---

FunderReady is a SaaS I'm building solo to prepare and review funding applications
against fund criteria. This post walks through the architecture.

## The pipeline

The core is a multi-stage Claude pipeline:

1. Criteria extraction from the fund's guidance.
2. Matching an application against those criteria.
3. Scored, actionable feedback for the applicant.

Each stage is a separate background job, so the system stays responsive.

## What I learned

Breaking the work into small, independent stages made the whole thing far easier
to test and reason about. Each stage has one job and a clear contract.

![A diagram of the pipeline](/images/blog/building-funderready/cover.jpg)
