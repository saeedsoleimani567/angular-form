# AngularBase

this project is for evaluating your basic knowledge of angular concepts. fork this project and make the requirements listed below done.

[TOC]

## Project Setup

1. fork this project
1. clone the project into you own machine
1. run `npm install`
1. run `npm start`

try to make clear commits for each requirement and avoid submitting all of the stuff in a single commit. after that push your changes to the forked project.

## Requirements

### Student

- user should be able to create a new student via the provided form

  the student fields are :

  | field          | description                                              | required |
  | -------------- | -------------------------------------------------------- | -------- |
  | first name     | should be at least 3 characters                          | true     |
  | last name      | should be at least 3 characters                          | true     |
  | age            | must be greater than 6 lower than 90                     | true     |
  | school name    | ...                                                      | false    |
  | favorite books | user should be able to add books as many as he/she wants | false    |

- user should be able to see students list and be able to edit or remove them

### Instructor

- user should be able to create an instructor according to following table

| field      | description                           | required |
| ---------- | ------------------------------------- | -------- |
| first name | should be at least 3 characters       | true     |
| last name  | should be at least 3 characters       | true     |
| age        | must be greater than 20 lower than 60 | true     |
| city       | the city instructor lives in          | false    |

- user should be able to see instructors list but there's no need to edit or remove them.

### Course

user should be able to create courses based on the following table
|field|description|required|
|---|---|---|
|instructor|must be selected from the created instructors|true|
|students|a list of created students|true|
|start date|...|true|
|end date|...|true|
|description|...|false

---

**if you're not familiar with services, manage your states at the top most level component and keep it sync with child components by using data binding**

**there's no need to API calls and the data should be only client side**

### Optional Requirement

- store user data inside the **Local Storage** so after page refresh the data are not gone.

## UI Design

there's no restriction for UI and it's totally up to you to decide how the app looks. you can use Angular Material, tailwind or even pure HTML without any styles.
