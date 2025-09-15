# Exclusive Clubhouse

An exclusive clubhouse where your members can write anonymous posts. Inside the clubhouse, members can see who the author of a post is, but outside they can only see the story and wonder who wrote it.


## Roadmap

### MVP

  - [x] Register and users able to log in.
  - [x] Non-members see anonymous messages.
  - [x] Members see messages with authors and dates.
  - [x] Admins can delete messages.

### Version 2
  - [x] Add page styling.
  - [x] Use external database.
  - [x] Deploy online.

## Finished Tasks

  - [/] Set up initial packages, readme, and project plan.
  - [/] Draft database tables.
  - [/] Create database tables.
  - [/] Create database scripts.
  - [/] Draft GET and POST routes.
    - [/] Create sign-up form. (GET/POST)
    - [/] Create log-in form. (GET/POST)
    - [/] Create new-message form. (GET/POST)
  - [/] Create routes. (Use res.send() as placeholder.)
  - [/] Create sign-up form.
  - [/] Add custom validator to confirm password field.
  - [/] Use `bcrypt` to secure passwords.
  - [/] Membership is not needed to create messages.
  - [/] Create log-in form.
  - [/] Create new-message form.
  - [/] Create new-message button/link that leads to the form.
  - [/] Add authentication.
  - [/] Add page not found route (404).
  - [/] Add basic error handler (500).
  - [/] Add server-side validation.
  - [/] Membership should be granted after entering secret pass code.
  - [/] isAdmin can be granted on sign-up, or another secret pass code, or manually editing the database.
  - [/] Update views for message board.
    - [/] Get all messages and view.
    - [/] Show author and date.
    - [/] Anonymize author and hide date for non-members.
    - [/] Show author and date for members.
  - [/] Message author and date must be hidden from non-members.

## Pending

  - [-] Add controller and create query functions for 
    - GET requests
      - [/] Message Board
    - POST requests
      - [/] Register User
        - [/] Use `bcrypt` to secure passwords.
      - [/] Login User
      - [/] New Message
      - [/] Join Member
      - [/] Grant Admin
      - [x] Delete Message
  - [9] Admin can see delete message button.
  - [9] Admin can delete messages.
