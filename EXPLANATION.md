# ApplyTrack, explained

ApplyTrack is a job application tracker. You record each job you apply for, move it through four statuses (Applied, Interview, Selected, Rejected), and see your numbers on a dashboard. Everything is saved in your browser, so there is no server and no account.

**Built with:** React 19, Vite (dev server and build), Tailwind CSS 4 (styling), lucide-react (icons).

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the app at http://localhost:5175 |
| `npm test` | Tests the logic in `src/lib` |
| `npm run lint` | Checks the code for common mistakes |
| `npm run build` | Creates the final version in `dist/` |

## The one idea to understand first

Data goes **down** through props. Events go **up** through functions.

```
                     App.jsx  (owns all the state)
                    /        \
   applications, filters      onStatusChange, onEdit, onDelete
        go down                      come back up
                    \        /
              Dashboard, Toolbar, List, Form
```

`App` holds the list. `ApplicationCard` cannot change the list. It can only call `onDelete`, and `App` decides what happens. So when something looks wrong, there is one place to look for the cause.

## Folder map

```
src/
  main.jsx                 Starts React
  App.jsx                  Owns the state and connects everything
  index.css                Design tokens (colours, font)
  constants/applications.js  The statuses, work modes and sort options
  data/sampleApplications.js Made-up examples
  lib/                     Plain JavaScript, no React
    applications.js          Statistics, filtering, sorting
    validation.js            Form checks
    dates.js                 Date helpers
    applications.test.js     Tests
  hooks/                   Reusable state logic
    useLocalStorage.js       useState that survives a refresh
    useApplications.js       Add, update, delete
    useFilters.js            Search, filter and sort choices
  components/
    ui/                    Building blocks that know nothing about jobs
      Button, IconButton, Field, Modal
    layout/                Header, Background
    dashboard/             Dashboard, StatusTab, StatBar
    applications/          Toolbar, FilterSelect, ApplicationList,
                           ApplicationCard, StatusSelect, ApplicationForm,
                           DeleteConfirmation, EmptyState
```

## What one application looks like

```js
{
  id: "9ac4601d-...",         // unique, never shown
  company: "Northwind Labs",
  role: "Frontend Developer",
  location: "Pune",           // may be ""
  workMode: "hybrid",         // remote | hybrid | onsite
  status: "interview",        // applied | interview | selected | rejected
  dateApplied: "2026-12-21",  // YYYY-MM-DD
  link: "",                   // may be ""
  notes: ""                   // may be ""
}
```

The whole app is an array of these objects.

## The features

### 1. Add, edit, delete (CRUD)

**File:** `hooks/useApplications.js`

| Action | Array method | Why |
| --- | --- | --- |
| Create | `[newItem, ...current]` | Copies the list with one more item |
| Read | `applications` | The state itself |
| Update | `current.map(...)` | Replaces only the item whose id matches |
| Delete | `current.filter(...)` | Keeps everything except that id |

None of them use `push` or `splice`. Those change the existing array, and React decides whether to re-render by checking if it received a *different* array. Change the old one and the screen may not update.

They also use `setApplications((current) => ...)` rather than reading `applications` directly. This guarantees each change starts from the latest list.

### 2. Statuses

**Files:** `constants/applications.js`, `StatusSelect.jsx`

Each status has an id, a label and a colour class. The tabs, the coloured pill, the form and the filter all loop over that same array, so they always agree.

### 3. Dashboard statistics

**Files:** `lib/applications.js` (`getStats`), `components/dashboard/`

The numbers are **not** kept in state. They are calculated from the list on each render. This is called *derived state*. If the count were stored separately, every add, edit and delete would have to remember to update it.

- **Heard back:** every application whose status is no longer Applied
- **Selected:** applications with the Selected status
- **Last 7 days:** applied today or in the six days before

The dashboard always counts all applications, even while the list below is filtered.

### 4. Search, filters and sorting

**Files:** `hooks/useFilters.js`, `Toolbar.jsx`, `lib/applications.js` (`filterAndSort`)

1. You type in the search box.
2. `Toolbar` calls `onChange("search", "react")`.
3. `useFilters` stores the new value, so `App` renders again.
4. `filterAndSort` builds the visible list from the full list.

The full list is never touched, so clearing the filters brings everything back. An application must pass all three checks (search, status **and** work mode) to appear.

The folder tabs and the Status dropdown both use `filters.status`. That is why clicking a tab also moves the dropdown.

`.sort()` normally changes the array it is called on. It is safe here because `.filter()` has already made a new one.

### 5. Saving with localStorage

**File:** `hooks/useLocalStorage.js`

- **Loading:** `useState(() => ...)` is given a function, so storage is read once, not on every render.
- **Saving:** `useEffect` runs after the list changes and writes it back.
- localStorage holds only text, so `JSON.stringify` and `JSON.parse` convert in each direction.
- `try/catch` keeps the app working if storage is blocked or the saved text is damaged.

To see it: DevTools (F12), Application tab, Local Storage, `applytrack.applications`.

### 6. The form

**Files:** `ApplicationForm.jsx`, `lib/validation.js`, `ui/Field.jsx`

These are *controlled inputs*: React state holds the value, and the input displays it. All eight fields share one `handleChange`, because each input's `name` matches a key in the state:

```js
setValues((current) => ({ ...current, [name]: value }));
```

On submit the values are trimmed, then checked. If anything is wrong, messages appear and the cursor moves to the first problem. Links must be web addresses, because a `javascript:` link could run code when clicked.

The same form adds and edits. If it receives an `application` it starts with those values, otherwise it starts empty.

### 7. The pop-ups

**File:** `ui/Modal.jsx`

This uses the browser's `<dialog>` element, which provides Escape to close and keeps keyboard focus inside. `App` remembers what is open in one `dialog` value instead of three separate booleans, so two pop-ups can never be open together.

## Follow one click through the code

You change Bluepeak from Applied to Interview:

1. `StatusSelect` calls `onChange("interview")`.
2. `ApplicationCard` had passed `onStatusChange` as that function.
3. `ApplicationList` adds the id: `onStatusChange(application.id, status)`.
4. `App` calls `updateApplication(id, { status })`.
5. `useApplications` builds a new array with that one item changed.
6. React renders again. The pill changes colour, the tab counts change, and "Heard back" goes up.
7. `useLocalStorage` saves the new list.

Trace this once in the editor and you have understood most of the app.

## The design system

The colours and font come from your image and live in `src/index.css`.

| Colour | Name | Used for |
| --- | --- | --- |
| `#CDDFFF` | `applied` | Applied |
| `#D6BBFB` | `interview` | Interview |
| `#FFD367` | `selected` | Selected |
| `#FFB1E9` | `rejected` | Rejected |
| `#FFFFFF` | `paper` | Cards, bar backgrounds |
| `#ADADAD` | `line` | Borders |
| `#48443B` | `ink` | Text, main buttons |

Writing `--color-applied` inside `@theme` makes Tailwind create `bg-applied`, `text-applied` and so on.

- The four folder tabs became the status tabs, and the blended panel became the dashboard.
- The three bars at the bottom of the image became the three statistic bars.
- **One change from the image:** its large text is white, which is hard to read on pastels. The app uses the dark `#48443B` instead.

## Suggested study order

1. `constants/applications.js`, to learn the data
2. `ui/Button.jsx`, a small component with props
3. `dashboard/StatBar.jsx` and `StatusTab.jsx`
4. `lib/applications.js` with its test file, for `map`, `filter` and `sort`
5. `hooks/useFilters.js`, then `useApplications.js`, then `useLocalStorage.js`
6. `ApplicationCard.jsx` and `ApplicationList.jsx`
7. `App.jsx`, where it all connects
8. `ApplicationForm.jsx` and `Modal.jsx`, the hardest two

## Exercises

1. **Easy:** add a "Company Z to A" sort. You need one line in `constants` and one in `comparers`.
2. **Easy:** add a "Withdrawn" status with its own colour. The tabs use `grid-cols-4`, so look there too. Should it count as "Heard back"?
3. **Medium:** add a salary field to the form and the card. What happens to applications saved before the field existed?
4. **Medium:** add an Undo button after deleting.
5. **Harder:** export the list to a JSON file and import it again.

## Limits to know about

- Data lives in one browser on one device. Clearing site data deletes it.
- If the app is open in two tabs, the last one to save wins.
- Only the current status is kept, not its history. A rejection after an interview counts only as Rejected.
