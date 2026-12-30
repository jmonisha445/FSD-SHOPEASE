# TravelTales — Week 2 Planning Document (`plan.md`)

> **Project:** TravelTales – Travel Blogging Platform  
> **Task:** Week 2 / Task 2 — Planning, Wireframes, Mermaid ERD-lite, REST API Plan & Scope  
> **Core Brief Alignment:** Matches [project-brief.md](project-brief.md) and follows the rules in [.agents/rules/Traveltales.md](.agents/rules/Traveltales.md).  
> **Workspace Structure:** `plan.md` sits in the repository root alongside `client/` (React + Vite) and `server/` (Express).  
> **Status:** Complete — editable Figma wireframes, Mermaid ERD-lite, REST API plan, and `/grill-me` decisions are all saved in `plan.md` and `docs/`. Ready to commit and push to GitHub.

---

## 1. UI Types

Most screens in a web application follow one of five common UI (User Interface) patterns. Understanding these patterns helps keep layouts consistent and easy to build.

| UI Type | Simple Meaning | TravelTales Example |
| :--- | :--- | :--- |
| **Landing** | Introduces a website or service and guides users to start exploring. | Home page |
| **Listing** | Displays a collection of items that can be searched, filtered, or sorted. | Blog List / Explore by Destination |
| **Detail** | Displays complete information about a single selected item. | Story Detail |
| **Form** | Collects structured input from the user and submits it to the backend. | Login, Register, Write / Edit Story |
| **Dashboard** | Shows a user's or administrator's organised records and status information. | My Stories Dashboard (Drafts & Published) |

> **Note:** A single page can combine more than one UI type. For example, **My Stories Dashboard** combines a **Listing** of the author's stories with status filters (Draft / Published) and quick action controls (Edit, Publish, Delete).

---

## 2. Page List and User Flow

### 2.1 The Seven TravelTales Pages

| No. | Page | Route (Planned) | UI Type(s) | Purpose |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **Home** | `/` | Landing | Introduces TravelTales and highlights featured destinations and recent travel stories. |
| 2 | **Blog List (Explore)** | `/blogs` | Listing | Lets readers browse, search, filter by destination/category, and sort published travel stories. |
| 3 | **Story Detail** | `/blogs/:id` | Detail | Shows one complete travel story with photos, destination, author details, and publish date. |
| 4 | **Write Story** | `/blogs/new` | Form | Lets signed-in travellers write a new travel story, add photos, save as draft, or publish. |
| 5 | **Edit Story** | `/blogs/:id/edit` | Form | Lets the author edit story text, update destination/category, manage photos, or change publish status. |
| 6 | **My Stories Dashboard** | `/my-stories` | Dashboard + Listing | Shows the signed-in author's drafts and published stories with quick Edit, Publish, and Delete actions. |
| 7 | **Login / Register** | `/login`, `/register` | Form | Allows travellers and readers to create an account or sign in. |

### 2.2 Reader & Writer User Flow

```mermaid
flowchart LR
    Home["Home"] --> Explore["Blog List (Explore)"]
    Home --> Auth["Login / Register"]
    Explore --> Detail["Story Detail"]
    Detail --> Explore
    Auth --> Dashboard["My Stories Dashboard"]
    Dashboard --> Write["Write Story"]
    Dashboard --> Edit["Edit Story"]
    Write --> CheckPub{"Publish now?"}
    CheckPub -- "Save Draft" --> Dashboard
    CheckPub -- "Publish" --> Detail
    Edit --> Detail
```

**How to read this flow:**
1. **Reader journey:** A visitor lands on **Home**, browses **Blog List (Explore)**, searches or filters by destination, and opens a **Story Detail** page to read the story and view photos.
2. **Writer journey:** A traveller signs in via **Login / Register**, opens **My Stories Dashboard**, clicks **Write Story**, adds content and photos, and either saves it as a **Draft** or **Publishes** it live.
3. **Editing journey:** From **My Stories Dashboard** (or an author-only button on **Story Detail**), the author opens **Edit Story** to update the text, photos, or publish status.

---

## 3. Wireframes

Wireframes are simple layout sketches that focus on **where elements sit on the screen**, not final colours, typography, or real photos.

### 3.1 Figma Deliverable Details

- **Tool:** Figma ([figma.com](https://www.figma.com/))
- **File Name:** `TravelTales - UI Wireframes`
- **Frame Size:** Desktop `1280 × 800 px` (consistent across all three frames)
- **Pages / Frames to create:**
  1. `01 - Blog List`
  2. `02 - Story Detail`
  3. `03 - Write Story`
- **Figma Share Link:** [TravelTales - UI Wireframes (Figma)](https://www.figma.com/design/PIBRk9InQbbkmyzXCL018W)

> **Tip:** Only three core screens are required for Week 2 (**Blog List**, **Story Detail**, and **Write Story**). Use plain rectangles, lines, text, and image placeholder boxes instead of real travel photos.

---

### 3.2 Wireframe 1 — Blog List / Explore (`1280 × 800 px`)

| Area | Elements to Include |
| :--- | :--- |
| **Header** | TravelTales logo, Home, Explore, Write Story, My Stories, Login |
| **Search area** | Search input (destination or keyword) and Search button |
| **Filter area** | Destination filter, trip category dropdown, and sort dropdown (Newest / Oldest) |
| **Story area** | Story cards arranged in a grid; each card has cover photo placeholder, title, destination badge, short excerpt, author + date, and **Read Story** button |
| **Footer** | About/contact/help links and copyright text |

**Editable Wireframe Preview:**

![Blog List Wireframe](docs/blog-list-wireframe.png)

**Layout Sketch (Text Reference):**

```text
+-------------------------------------------------------------------------+
| [TravelTales]    Home   Explore   Write Story   My Stories   Login      |  Header
+-------------------------------------------------------------------------+
|  [ Search by destination or keyword...                  ]  [ Search ]   |  Search area
+-------------------------------------------------------------------------+
|  Destination: [ All v ]   Category: [ All v ]   Sort: [ Newest v ]      |  Filter area
+-------------------------------------------------------------------------+
|  +-----------------+   +-----------------+   +-----------------+        |
|  |  [ Cover Photo ]|   |  [ Cover Photo ]|   |  [ Cover Photo ]|        |
|  |  Story Title    |   |  Story Title    |   |  Story Title    |        |  Story area
|  |  [ Kyoto ]      |   |  [ Leh-Ladakh ] |   |  [ Goa ]        |        |  (card grid)
|  |  Short excerpt..|   |  Short excerpt..|   |  Short excerpt..|        |
|  |  [ Read Story ] |   |  [ Read Story ] |   |  [ Read Story ] |        |
|  +-----------------+   +-----------------+   +-----------------+        |
|                       <  Prev   1  2  3   Next  >                       |
+-------------------------------------------------------------------------+
|  About | Contact | Help                      © 2026 TravelTales         |  Footer
+-------------------------------------------------------------------------+
```

- **Check:** Can a reader search by destination, filter by category, compare story cards, and open a travel story?

---

### 3.3 Wireframe 2 — Story Detail (`1280 × 800 px`)

| Area | Elements to Include |
| :--- | :--- |
| **Header** | Same navigation as the Blog List page |
| **Cover & photos** | Large cover photo placeholder and row of trip photo thumbnail placeholders |
| **Story header** | Story title, destination badge, category badge, author name, and publish date |
| **Story body** | Full readable story text with optional photo captions |
| **Actions** | Author-only **Edit** / **Delete** buttons (and **Bookmark / Like** *only if clearly labelled optional / Stretch*) |
| **Extra details** | Short author bio and links to more stories from the same destination |

**Editable Wireframe Preview:**

![Story Detail Wireframe](docs/story-detail-wireframe.png)

**Layout Sketch (Text Reference):**

```text
+-------------------------------------------------------------------------+
| [TravelTales]    Home   Explore   Write Story   My Stories   Login      |  Header
+-------------------------------------------------------------------------+
|  +-------------------------------------------------------------------+  |
|  |                      [ Large Cover Photo ]                        |  |  Cover image
|  +-------------------------------------------------------------------+  |
|  [Photo 1]  [Photo 2]  [Photo 3]  [Photo 4]                             |  Thumbnails
|                                                                         |
|  Title: Three Quiet Days in Kyoto                                       |
|  [ Kyoto ]  [ Solo Travel ]    By: A. Sharma  •  Published: 28 Dec 2026 |  Story header
|                                                                         |
|  Full travel story paragraphs describing the itinerary, tips,           |
|  local food, transport advice, and memorable highlights...              |  Story body
|                                                                         |
|  [ Edit Story ]  [ Delete ]  (author only)                              |  Actions
|  [ Bookmark / Save (Optional - Stretch) ]                               |
+-------------------------------------------------------------------------+
|  About the Author: Short bio | More stories from Kyoto                  |  Extra details
+-------------------------------------------------------------------------+
```

- **Check:** Can a reader comfortably read the story, browse its photos, and see which destination and author it belongs to?

---

### 3.4 Wireframe 3 — Write / Edit Story (`1280 × 800 px`)

| Area | Elements to Include |
| :--- | :--- |
| **Header** | Simplified editor header with TravelTales logo and **Back to My Stories** |
| **Story details** | Title input, Destination selector, Category selector, and short Excerpt input |
| **Photos section** | Cover image URL/placeholder input plus Add Photo rows (image URL + caption) |
| **Story body** | Large multiline editor area for writing the travel story |
| **Final actions** | **Save as Draft** button, **Publish Story** button, and **Cancel** link |

**Editable Wireframe Preview:**

![Write Story Wireframe](docs/write-story-wireframe.png)

**Layout Sketch (Text Reference):**

```text
+-------------------------------------------------------------------------+
| [TravelTales]                        Write Story     Back to My Stories |  Header
+-------------------------------------------------------------------------+
|  Story Title        [                                                ]  |
|  Destination        [ Select destination v ]  Category [ Select v ]     |  Story details
|  Short Excerpt      [                                                ]  |
|                                                                         |
|  Cover Photo URL    [ https://...                     ]  [ Preview ]    |  Photos section
|  Trip Photos        [ Image URL ] [ Caption          ]  [ + Add Photo ] |
|                                                                         |
|  Story Content                                                          |
|  +-------------------------------------------------------------------+  |
|  | Write your travel story here...                                   |  |  Story body
|  |                                                                   |  |
|  |                                                                   |  |
|  +-------------------------------------------------------------------+  |
|                                                                         |
|  [ Cancel ]                  [ Save as Draft ]     [ Publish Story ]    |  Final actions
+-------------------------------------------------------------------------+
```

- **Check:** Can a signed-in traveller enter a destination, write their story, attach photos, and save it as a draft or publish it?

---

## 4. ERD-lite (Mermaid Database Diagram)

An **Entity Relationship Diagram (ERD)** shows the database tables, their fields, and how the tables connect to each other.

### 4.1 Basic ERD Terms

| Term | Simple Meaning |
| :--- | :--- |
| **Entity / Table** | A group of related records, such as `User` or `Story`. |
| **Attribute / Field** | One piece of information stored in a table, such as `title` or `status`. |
| **PK — Primary Key** | A field that uniquely identifies each row in a table (for example, `id`). |
| **FK — Foreign Key** | A field that stores the primary key of a row in another table to link them together. |
| **One-to-many (`\|\|--o{`)** | One row in a parent table can be linked to zero, one, or many rows in a child table. |

### 4.2 Mermaid ERD-lite (Five MVP Tables Only)

> `Comment` and `Bookmark` (and `Like` / `Follow`) are **intentionally excluded** because they are Stretch features outside the five-table MVP database design.

```mermaid
erDiagram
    User ||--o{ Story : writes
    Destination ||--o{ Story : "is featured in"
    Category ||--o{ Story : classifies
    Story ||--o{ StoryPhoto : contains
    User ||--o{ StoryPhoto : uploads

    User {
        int id PK
        string name
        string email
        string passwordHash
        string bio
        string role
        datetime createdAt
    }

    Destination {
        int id PK
        string name
        string slug
        string country
        string description
        string coverImageUrl
    }

    Category {
        int id PK
        string name
        string slug
    }

    Story {
        int id PK
        int authorId FK
        int destinationId FK
        int categoryId FK
        string title
        string slug
        string excerpt
        string content
        string coverImageUrl
        string status
        datetime publishedAt
        datetime createdAt
        datetime updatedAt
    }

    StoryPhoto {
        int id PK
        int storyId FK
        int uploadedById FK
        string imageUrl
        string caption
        int sortOrder
        datetime createdAt
    }
```

### 4.3 Plain-Language Explanation of the Five Tables and Relationships

**Tables:**
1. **`User`** stores traveller and reader accounts. Passwords are stored as `passwordHash` (never plain text).
2. **`Destination`** stores places people write about (e.g., Kyoto, Goa, Leh-Ladakh) so readers can reliably search and filter blogs by destination.
3. **`Category`** stores trip styles (e.g., Solo, Adventure, Budget, Food, Heritage) for clean filtering on the Blog List page.
4. **`Story`** stores each travel blog post, including its `title`, URL-friendly `slug`, short `excerpt`, full `content`, `coverImageUrl`, `status` (`draft` or `published`), and timestamps.
5. **`StoryPhoto`** stores additional photos attached to a story, along with an optional `caption` and `sortOrder` to control display order.

**One-to-many relationships (all 5):**
1. **`User` → `Story`**: One traveller can write many travel stories.
2. **`Destination` → `Story`**: One destination can be featured in many travel stories.
3. **`Category` → `Story`**: One category can classify many travel stories.
4. **`Story` → `StoryPhoto`**: One story can contain many attached photos.
5. **`User` → `StoryPhoto`**: One user can upload many story photos.

### 4.4 ERD Verification Checklist

- [x] Diagram begins with `erDiagram`
- [x] Exactly five table names appear: `User`, `Destination`, `Category`, `Story`, `StoryPhoto`
- [x] PK and FK fields are marked clearly
- [x] All five one-to-many relationships are shown
- [x] Stretch tables (`Comment`, `Bookmark`, `Like`, `Follow`) are NOT included

---

## 5. REST API Plan

The REST API lets the React frontend (`client/`) request or update data stored by the Express backend (`server/`). In line with [.agents/rules/Traveltales.md](.agents/rules/Traveltales.md), every request body and query parameter is validated with **Zod**, and secrets stay in `.env` (never committed).

### 5.1 HTTP Methods Used

| HTTP Method | Purpose | TravelTales Example |
| :--- | :--- | :--- |
| **`GET`** | Read information without changing data | Search travel stories by destination |
| **`POST`** | Create a new record or submit an action | Register an account or create a story |
| **`PATCH`** | Update part of an existing record | Edit a story or publish a draft |
| **`DELETE`** | Remove a record | Delete a story or remove a photo |

> **Authentication note:** Auth-protected routes check a signed-in session (for example, an HTTP-only JWT cookie or bearer token). Ownership checks ensure users can only edit/delete their own stories and photos.

---

### 5.2 Auth Endpoints (`/api/auth`)

| Method | Path | Login Needed | Request Body | Response (Success) | Purpose / Notes |
| :--- | :--- | :---: | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | No | `{ name, email, password, bio? }` | `201 Created` — `{ user: { id, name, email, bio, role } }` | Create a new account (`role` defaults to `user`); reject duplicate email with `409`. |
| `POST` | `/api/auth/login` | No | `{ email, password }` | `200 OK` — `{ user: { id, name, email, bio, role } }` (plus auth cookie/token) | Verify email and password hash; return `401` on invalid credentials. |
| `POST` | `/api/auth/logout` | Yes | _None_ | `200 OK` — `{ message: "Logged out" }` | Clear auth cookie / end user session. |
| `GET` | `/api/auth/me` | Yes | _None_ | `200 OK` — `{ user: { id, name, email, bio, role } }` | Return the currently signed-in user; return `401` if not logged in. |

---

### 5.3 Destinations & Categories Endpoints (`/api/destinations`, `/api/categories`)

| Method | Path | Login Needed | Request Body | Response (Success) | Purpose / Notes |
| :--- | :--- | :---: | :--- | :--- | :--- |
| `GET` | `/api/destinations` | No | _None_ (optional `?search=`) | `200 OK` — `{ items: [{ id, name, slug, country, coverImageUrl, storyCount }] }` | List seeded/added destinations using case-insensitive partial search for home cards, filters, and the Write Story dropdown. |
| `GET` | `/api/destinations/:id` | No | _None_ | `200 OK` — `{ id, name, slug, country, description, coverImageUrl, storyCount }` | Get details for one destination; return `404` if not found. |
| `POST` | `/api/destinations` | Yes | `{ name, slug, country, description?, coverImageUrl? }` | `201 Created` — created destination object | Add a new destination if missing (validate duplicate slug with `409`; can be restricted to admin later). |
| `GET` | `/api/categories` | No | _None_ | `200 OK` — `{ items: [{ id, name, slug }] }` | List trip categories for filters and story editor dropdown. |

---

### 5.4 Story Endpoints (`/api/stories`)

| Method | Path | Login Needed | Request Body | Response (Success) | Purpose / Notes |
| :--- | :--- | :---: | :--- | :--- | :--- |
| `GET` | `/api/stories` | No | _None_ (query params: `?search=&destination=&category=&sort=&page=&limit=`) | `200 OK` — `{ items: [...], page, limit, total }` | Return **published** stories only; support search by title/excerpt/destination, filter, sort, and pagination. |
| `GET` | `/api/stories/mine` | Yes | _None_ (optional `?status=draft\|published`) | `200 OK` — `{ items: [...] }` | List all stories (drafts + published) written by the signed-in user for My Stories Dashboard. |
| `GET` | `/api/stories/:id` | Optional | _None_ | `200 OK` — `{ id, title, slug, excerpt, content, coverImageUrl, status, publishedAt, author, destination, category, photos: [...] }` | Return one story with its photos. Public if `published`; return `403`/`404` for a `draft` unless requested by its author. |
| `POST` | `/api/stories` | Yes | `{ title, destinationId, categoryId, excerpt, content, coverImageUrl?, status? }` | `201 Created` — created story object | Create a new story (`status` defaults to `draft`; sets `publishedAt` if `published`). |
| `PATCH` | `/api/stories/:id` | Yes (Author) | Partial object, e.g. `{ title, content, destinationId, status }` | `200 OK` — updated story object | Edit a story or toggle `draft` ↔ `published`. Return `403` if caller is not the author. |
| `DELETE` | `/api/stories/:id` | Yes (Author) | _None_ | `200 OK` — `{ message: "Story deleted" }` | Hard-delete a story and cascade-delete its `StoryPhoto` rows. Return `403` if caller is not the author. |

---

### 5.5 Story Photo Endpoints (`/api/stories/:storyId/photos`, `/api/photos/:id`)

| Method | Path | Login Needed | Request Body | Response (Success) | Purpose / Notes |
| :--- | :--- | :---: | :--- | :--- | :--- |
| `GET` | `/api/stories/:storyId/photos` | Optional | _None_ | `200 OK` — `{ items: [{ id, imageUrl, caption, sortOrder }] }` | Return photos for a story ordered by `sortOrder` (respect draft ownership rules). |
| `POST` | `/api/stories/:storyId/photos` | Yes (Author) | `{ imageUrl, caption?, sortOrder? }` | `201 Created` — created photo object | Attach a photo to a story owned by the signed-in user. Validate HTTPS `imageUrl` format with Zod. |
| `PATCH` | `/api/photos/:id` | Yes (Owner) | Partial object, e.g. `{ caption, sortOrder }` | `200 OK` — updated photo object | Update caption or display order for an existing photo. |
| `DELETE` | `/api/photos/:id` | Yes (Owner) | _None_ | `200 OK` — `{ message: "Photo deleted" }` | Remove a photo from a story. |

---

### 5.6 Common Error Responses

| Status Code | Meaning | When It Happens |
| :---: | :--- | :--- |
| `400 Bad Request` | Invalid input | Zod validation fails (missing title, invalid URL, bad status value). |
| `401 Unauthorized` | Not logged in | Accessing `/api/auth/me`, `/api/stories/mine`, or write routes without a valid session. |
| `403 Forbidden` | Not allowed | Viewing someone else's draft, or editing/deleting another author's story or photo. |
| `404 Not Found` | Resource missing | Story, destination, or photo ID does not exist. |
| `409 Conflict` | State conflict | Email already registered or duplicate destination slug. |

---

## 6. MVP vs Stretch Scope

To finish a reliable, working travel blog within one semester, keep **MVP** focused on the three features from [project-brief.md](project-brief.md). Only start **Stretch** features after the MVP is tested and complete.

| MVP (Must Have in Version 1) | Stretch (Optional Enhancements) |
| :--- | :--- |
| User Register / Login / Logout with protected routes | Comments and replies on travel stories |
| Read & search published travel blogs by destination and keyword | Bookmarks / Save stories for trip planning |
| Filter stories by destination and category, with pagination | Likes and author follow system |
| Story Detail view with cover image and photo gallery | Direct cloud image uploads (e.g., Cloudinary / S3) |
| Write, edit, save as draft, publish, and delete stories with photo URLs | Interactive destination map view |
| My Stories Dashboard (drafts and published) | Rich-text / Markdown toolbar & auto-save drafts |
| Server-side Zod validation for every request | Cloud deployment & reading analytics |

---

## 7. Decisions and Risks

### 7.1 Key Design Decisions (Confirmed via `/grill-me`)

| Question / Risk | Confirmed MVP Decision | Why It Matters |
| :--- | :--- | :--- |
| **Who can view unpublished (`draft`) stories?** | Only the **author** who created the draft can see or edit it. `GET /api/stories` strictly filters `status = "published"`, and `GET /api/stories/:id` returns `403`/`404` to everyone else (including other logged-in users). | Prevents unfinished stories from leaking publicly. |
| **How are photos handled in MVP?** | Store validated HTTPS **`imageUrl`** links in `Story.coverImageUrl` and `StoryPhoto.imageUrl` (direct file/cloud upload is Stretch). | Avoids complex file storage setup while still fulfilling Feature 3 (stories with photos). |
| **What happens to photos when a story is deleted?** | **Hard-delete** the `Story` and **cascade-delete** all of its `StoryPhoto` rows. | Prevents orphan photo records in the database. |
| **How do we handle duplicate story titles?** | Auto-generate a unique `slug` (e.g., `weekend-in-goa-2`) and fetch by numeric `id` in MVP API routes. | Multiple travellers can write about the same destination without collisions. |
| **How are destinations managed & searched?** | Seed curated destinations, support **case-insensitive partial search**, and reject duplicate slugs (`409`) when adding new destinations. | Keeps destination filters clean and avoids typos splitting stories. |
| **Can one account both read and write stories?** | **Yes (MVP rule):** every registered account gets `role = "user"` and can both read published stories and write/manage their own stories (plus optional `admin` role). | Matches the brief simply without unnecessary role complexity. |
| **How do we prevent bad or unsafe input (XSS)?** | Store plain text, validate every request body and query parameter with **Zod**, render safely as React text (never `dangerouslySetInnerHTML`), and keep secrets in `.env`. | Protects users from XSS and protects the API from malformed input. |
| **What should be completed in the semester?** | Complete all **MVP** items in Section 6 first. Keep **Comments, Bookmarks, Likes, Follow, Cloud Uploads, Maps, and Rich-Text Editor** locked in **Stretch**. | Reduces scope creep so the core platform works end-to-end. |

### 7.2 `/grill-me` Session Log (Completed)

All 8 design questions were reviewed one at a time and confirmed:

| # | Question Topic | Final Decision | Any Change Needed in `plan.md`? |
| :-: | :--- | :--- | :--- |
| 1 | Draft story privacy & authorization | Author only — return `403`/`404` to everyone else (including other logged-in users). | No — already matches Section 5.4 and 7.1. |
| 2 | Photo URLs vs real file uploads | Validated HTTPS `imageUrl` only in MVP; direct file/cloud uploads move to Stretch. | Minor clarity added to `POST /api/stories/:storyId/photos` (HTTPS check). |
| 3 | Cascade deleting story photos | Hard-delete the story and cascade-delete all its `StoryPhoto` rows. | Minor clarity added to `DELETE /api/stories/:id`. |
| 4 | Duplicate story titles & slug collisions | Auto-generate unique slugs (e.g., `weekend-in-goa-2`) and fetch by numeric ID in MVP API routes. | No — already matches Section 5.4 and 7.1. |
| 5 | Destination search & duplicate place names | Seed curated destinations + case-insensitive partial search + duplicate slug check. | Updated `GET /api/destinations` note and added to Section 7.1. |
| 6 | Single `user` role vs `reader` / `writer` roles | Single `user` role in MVP (read + write own stories), plus optional `admin`. | No — already matches Section 5.2 and 7.1. |
| 7 | Preventing XSS / unsafe story content | Store plain text, validate with Zod, render safely as React text (no `dangerouslySetInnerHTML`). | No — already matches Section 5 and 7.1. |
| 8 | Scope cut / what is too big for one semester | Lock Comments, Bookmarks, Likes, Follow, Cloud Uploads, Maps, and Rich-Text Editor in Stretch. | Confirmed in Section 6 and 7.1. |

---

## 8. `docs/` Wireframe & Supporting Files

Exported PNGs from the editable Figma file (`TravelTales - UI Wireframes`) are saved in `docs/` alongside backup SVG vectors. The required Mermaid source and written plan remain here in `plan.md`.

| File Path | Contents | Status |
| :--- | :--- | :--- |
| `docs/blog-list-wireframe.png` | Exported Figma `01 - Blog List` frame | Created |
| `docs/story-detail-wireframe.png` | Exported Figma `02 - Story Detail` frame | Created |
| `docs/write-story-wireframe.png` | Exported Figma `03 - Write Story` frame | Created |
| `docs/blog-list-wireframe.svg` | Backup vector `01 - Blog List` wireframe (`1280 × 800 px`) | Created |
| `docs/story-detail-wireframe.svg` | Backup vector `02 - Story Detail` wireframe (`1280 × 800 px`) | Created |
| `docs/write-story-wireframe.svg` | Backup vector `03 - Write Story` wireframe (`1280 × 800 px`) | Created |
| `docs/traveltales-erd.png` | Exported Mermaid ERD image | Optional |
| `docs/traveltales-user-flow.png` | Exported User Flow image | Optional |

---

## 9. Task 2 Submission Checklist

- [x] Seven TravelTales pages listed
- [x] Five UI types understood and mapped
- [x] Blog List wireframe created in Figma (`01 - Blog List`) and exported to `docs/blog-list-wireframe.png`
- [x] Story Detail wireframe created in Figma (`02 - Story Detail`) and exported to `docs/story-detail-wireframe.png`
- [x] Write Story wireframe created in Figma (`03 - Write Story`) and exported to `docs/write-story-wireframe.png`
- [x] Five-table Mermaid ERD created (`User`, `Destination`, `Category`, `Story`, `StoryPhoto`)
- [x] All five one-to-many relationships shown
- [x] Stretch tables (`Comment`, `Bookmark`, `Like`, `Follow`) excluded from MVP ERD
- [x] REST API plan completed for auth, destinations/categories, stories, and photos
- [x] `/plan` document created and ready to review
- [x] `/grill-me` completed and decisions recorded in Section 7.2
- [x] MVP and Stretch features identified
- [x] `plan.md` saved in repository root
- [ ] `plan.md` (and optional `docs/` PNGs) committed and pushed to GitHub — *do not commit passwords, API secrets, or `.env` files*
