# Context for testing

We want to test the feature to add candidates to the system.To do that:
    - We go to the home page where we have a button "Añdir Nuevo Candidato".
- That takes us to / add - candidate.That's a for with several sections:
    - One to fill basic candidate data(e.g.name / surname, email, phone and address)
        - CV(in a file)
        - Button to add education(and remove the existing education)
            - Button to add experience(and remove the existing experience)

Tests should be as complete as possible, and try to test different cases(e.g.what if the name or surname other data is missing, what if the CV is missing, or education / experience is missing, etc.)

# Requirements

- Mock Database calls and other dependencies as needed
- Only the tooling already present in the repo is used (e.g.Jest)

# Output

- [] A file with all the tests is added to @backend/src/tests / tests - AGM.test.ts folder
- [] A file with all the prompts used(plus any clarification questions and their answere) is added in @prompts / prompts - iniciales.ts

# Acceptance criteria

- [] A file with all the tests is added to @backend/src/tests / tests - AGM.test.ts folder
- [] All tests are passing
- [] A file with all the prompts used(plus any clarification questions and their answere) is added in @prompts / prompts - iniciales.ts
- [] Test coverage should be 100 %. If some feature is not possible to test, document why it is not and how to test it manually.
- [] Database calls are mocked
- [] Only the tooling already present in the repo is used (e.g. Jest)