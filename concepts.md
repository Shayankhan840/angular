# Angular Async, RxJS, Observables & Signals — Quick Reference

## 1. React vs. Angular: Async Mental Model

| Feature | React | Angular |
| :--- | :--- | :--- |
| **Default Async Primitive** | Promises (Standard JS) | Observables (RxJS) |
| **Execution Trigger** | Calling the function / `await` (Eager) | Calling `.subscribe()` or `toSignal()` (Lazy) |
| **Error Handling** | `try / catch` blocks | `error` callback in `.subscribe()` or `catchError()` |
| **Modern Data Fetching** | TanStack Query / `use()` | `toSignal()` / `httpResource()` |

* **Note on `async / await`:** `.subscribe()` is **not** `async / await`. `async / await` pauses sequential execution for a single Promise; `.subscribe()` registers callbacks (`next`, `error`, `complete`) that run whenever an Observable emits data. (If a Promise is ever needed in Angular, use `firstValueFrom(obs$)`).

---

## 2. Observables & RxJS Basics

### What is an Observable?
An **Observable** is a lazy data stream (like a YouTube channel):
1. Creating an Observable (`this.http.get(...)`) does **not** execute the request.
2. Execution starts only when you **subscribe** (`.subscribe()` or `toSignal()`).
3. Unlike a Promise (which resolves once), an Observable can emit **multiple values over time** and can be canceled via `.unsubscribe()`.
4. By convention, Observable variables end with a `$` suffix (e.g., `users$`).

### Promise vs. Observable

| Aspect | Promise | Observable |
| :--- | :--- | :--- |
| **Values** | Single value (resolve/reject) | Multiple values over time (stream) |
| **Execution** | Eager (starts immediately on creation) | Lazy (starts only on `.subscribe()`) |
| **Cancellation** | Not natively cancelable | Cancelable via `.unsubscribe()` |
| **Operators** | `.then()` / `.catch()` only | Full RxJS `.pipe()` toolkit (`map`, `filter`, `debounceTime`, `catchError`) |

### What is RxJS?
**RxJS** (Reactive Extensions for JavaScript) is Angular's built-in reactive library. It provides `.pipe()` and **operators** to transform, filter, or handle errors on stream data before it reaches your component:
* **`map` (RxJS):** Transforms stream items inside `.pipe(map(...))` before `.subscribe()` or `toSignal()`. *(Distinct from JS `Array.prototype.map()`, which transforms standard arrays anywhere).*
* **`filter`:** Passes only values matching a condition.
* **`debounceTime`:** Waits for a pause in events (useful for search inputs).
* **`catchError`:** Intercepts stream errors and returns a fallback Observable (like `of([])`).

---

## 3. When to Use `toSignal()` / `signal()` vs. `.subscribe()`

> **Rule of Thumb:**
> * **Displaying data or state in the UI template** $\rightarrow$ `signal()` / `toSignal()`
> * **Executing an imperative action / side effect** $\rightarrow$ `.subscribe()`

### Use `toSignal()` / `signal()` when:
* **Rendering fetched data in HTML** (`GET` requests for lists, profiles, dashboards). `toSignal()` automatically subscribes on init and **automatically unsubscribes** when the component is destroyed (preventing memory leaks).
* **Managing local UI state** (`isLoading = signal(false)`, `errorMessage = signal('')`) or derived state (`computed()`).
* **Why Signals matter internally:** Signals notify Angular's change detection of the exact DOM binding that changed—enabling targeted updates and compatibility with modern **Zoneless** Angular without scanning the entire component tree.

```typescript
// Displaying data in template -> toSignal() + catchError()
export class UserListComponent {
  private http = inject(HttpClient);
  errorMessage = signal<string | null>(null);

  users = toSignal(
    this.http.get<User[]>('/api/users').pipe(
      map((res) => res),
      catchError(() => {
        this.errorMessage.set('Failed to load users.');
        return of([]);
      })
    ),
    { initialValue: [] }
  );
}