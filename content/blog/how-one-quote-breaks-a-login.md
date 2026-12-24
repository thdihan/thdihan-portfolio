---
title: How one quote breaks a login
date: 2026-12-20
summary: SQL injection turns a username box into a way into the database. Here is how it works, and the small change that stops it.
thumbnail: /uploads/how-one-quote-breaks-a-login.webp
thumbnailAlt: A login form with the text quote OR 1=1 typed as the username
topics: [Security, Web]
sample: true
---

A login form asks for a username. The server puts it in a database query. If it does that by joining text together, a visitor can change the query itself.

## The vulnerable version

```js
const query = "SELECT * FROM users WHERE name = '" + name + "'";
const result = await db.query(query);
```

With the name `ana`, the database receives what you expect:

```sql
SELECT * FROM users WHERE name = 'ana'
```

Now type this in the box instead:

```text
' OR 1=1 --
```

The query becomes:

```sql
SELECT * FROM users WHERE name = '' OR 1=1 --'
```

The first quote closes the name early. `1=1` is always true, so every row matches. The two dashes turn the rest of the line into a comment, which hides the leftover quote.

## The fix

Send the query and the value separately:

```js
const result = await db.query("SELECT * FROM users WHERE name = $1", [name]);
```

This is a parameterized query. The database reads the query first, then treats the value as plain text. The same attack now looks for a user whose name is literally `' OR 1=1 --`, and finds no one.

## What does not fix it

- **Removing quotes by hand.** It is easy to miss a case, and it breaks real names such as O'Brien.
- **Checking the input in the browser.** An attacker can send a request without ever opening your page.
- **Hiding error messages.** This is worth doing, but the hole is still there.

## A quick check for your own code

Search for places where a query is built with `+` or a template string. Each one that includes user input should become a parameter.

You can try the attack safely in the demo on my [portfolio](/portfolio#security).
