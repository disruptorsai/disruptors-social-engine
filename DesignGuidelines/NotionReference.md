# Notion Content OS — Design Reference

Source: https://www.notion.so/Kyle-s-Content-OS-25f680bea1b280f49e6bff8f78b176ed

## Page Layout

The main page is a single scrollable dashboard with color-coded sections and inline databases.

### Sections (top to bottom)
1. **How to Use** — onboarding/guide page (linked sub-page)
2. **Short-Form Video** (pink header) — inline database (board + calendar views)
3. **Long-Form Video** (red header) — inline database (board + calendar views)
4. **Newsletters** (red header) — inline database (board + calendar views)
5. **Stories** (red header) — inline database (board + calendar views)
6. **Content Types & Suggestions** — linked reference page
7. **Checklists** — Engagement Post, Authority Post, Sales Post (inline on page)
8. **Weekly Post Layout** — table showing Mon-Fri posting schedule (2 posts/day)

## Database Views Per Content Type

Each content section uses the same 3-view pattern:

### 1. Board View (Kanban)
- Grouped by **Status** column
- Card size: small
- Displays: Title, Edited Video link, Type tag
- This is the primary working view for pipeline management

### 2. Calendar View
- Organized by **Post Date**
- Displays: Title, Type, Status
- Used for scheduling and consistency tracking

### 3. Leaders List (Table View)
- Separate data source per content type
- Columns: Creator, Rating, Followers/Subs, Social Link, Niche
- Sorted by Rating (desc), then Followers (desc)
- Used for tracking inspiration sources

## Status Pipelines

### Shorts Pipeline
Idea → Scripting → To Film → To Edit → Needs Review → To Post → Posted

### Long-Form / Newsletter / Stories Pipeline
Idea → Rough Draft → To Edit → To Post → Posted

## Content Item Properties

### Shorts [OS]
| Property        | Type   | Options/Notes                                                                 |
|-----------------|--------|-------------------------------------------------------------------------------|
| Video Title     | title  |                                                                               |
| Status          | status | Idea, Scripting, To Film, To Edit, Needs Review, To Post, Posted             |
| Type            | select | AI for Business Use, AI for Personal Use, Relevant AI News, Repurposed Clip, AI Conspiracy, Collaboration, Sales/Ad, AI ART |
| Caption         | text   |                                                                               |
| Script URL      | url    |                                                                               |
| Edited Video    | url    |                                                                               |
| Raw Video Clip  | text   |                                                                               |
| Inspiration     | text   |                                                                               |
| Assigned Editor | select | JC, John Kerk, Hero                                                           |
| Lead Magnet     | text   |                                                                               |
| Post Date       | date   |                                                                               |

### Newsletter / Long-Form / Stories [OS]
| Property       | Type   | Options/Notes                                           |
|----------------|--------|---------------------------------------------------------|
| Video Title    | title  |                                                         |
| Status         | status | Idea, Rough Draft, To Edit, To Post, Posted             |
| Type           | select | Growth, Authority/Niche, Personal, Sponsored, Lead Magnet |
| Script         | text   |                                                         |
| Raw Footage    | url    |                                                         |
| Original Video | url    |                                                         |
| Edited Video   | url    |                                                         |
| Post Date      | date   |                                                         |

### Leader Lists
| Property     | Type             | Notes                              |
|--------------|------------------|------------------------------------|
| Creator      | title            |                                    |
| Rating       | select           | 1-3 stars                          |
| Followers/Subs | number         | Formatted with commas              |
| Social Link  | url              | Instagram (shorts) / YouTube (long)|
| Niche        | select           | Varies per list                    |
| Last Updated | last_edited_time | Auto                               |

## Content Strategy Framework (from Notion)

### 3 Post Types
- **Engagement** — broad appeal, beginner-friendly, actionable tips (attracts NEW audiences)
- **Authority** — deeper, personal, unique perspectives (builds trust with existing audience)
- **Conversion/Sales** — calls to action, testimonials, social proof (drives action)

### Posting Ratios
| Audience Size        | Engagement | Authority | Conversion |
|----------------------|------------|-----------|------------|
| Small (<1k)          | 70%        | 20%       | 5%         |
| Moderate             | 60%        | 30%       | 10%        |
| Sales cycle          | 55%        | 25%       | 20%        |

### Weekly Layout (10 posts/week)
| Day       | Mon        | Tue        | Wed        | Thu        | Fri        |
|-----------|------------|------------|------------|------------|------------|
| Post 1    | Engagement | Engagement | Engagement | Engagement | Engagement |
| Post 2    | Sales      | Authority  | Sales      | Authority  | Engagement |

= 6 Engagement, 2 Authority, 2 Sales per week

## Post Quality Checklists

### Engagement Post
- [ ] Video under 50 seconds?
- [ ] Actionable tip (save-worthy)?
- [ ] Beginner-friendly?
- [ ] Broad audience appeal?

### Authority Post
- [ ] Unique solution to common problem?
- [ ] Worth $5 in advice?
- [ ] Goes against the grain?
- [ ] Intermediate level (ideal audience > broad audience)?

### Sales Post Ideas
- Testimonials
- Achievements
- Social proof
- Specific knowledge for target audience
- Transformations
- Direct offering

## 5-Step Workflow (from "How to Use" page)
1. **Find** — Identify 5+ leaders to emulate (message, aesthetic, mission, resources)
2. **Learn** — Daily study of leaders' communication, visuals, infrastructure
3. **Write** — Capture ideas constantly; scripts need hook + value + CTA
4. **Film & Edit** — Film, assign editors, set deadlines on calendar
5. **Post** — Schedule, track consistency, focus on inputs over results
