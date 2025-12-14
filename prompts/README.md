# Tooling

This exercise was created using **Antigravity** + **Gemini 3 Pro**.

Below is the Walkthrough produced by antigravity, with a summary of what was done, how to test, etc.

# Walkthrough - Add Candidate Tests

I have added comprehensive tests for the "add candidate" feature in the backend.

## Changes

### Backend

#### [NEW] [tests-AGM.test.ts](file:///home/albert/projects/ai4devs/AI4Devs-tdd-2510_Sr/backend/src/tests/tests-AGM.test.ts)
- Created a new test file to test `application/services/candidateService.ts`.
- Mocked `domain/models/Candidate`, `Education`, `WorkExperience`, `Resume`, and `application/validator` to isolate the service logic and avoid DB interactions.
- Implemented the following test cases:
    - **Success**: Add candidate with all fields.
    - **Success**: Add candidate with only required fields.
    - **Failure**: Validation error.
    - **Failure**: Duplicate email (P2002 error).
    - **Failure**: Database connection error.
    - **Success**: Add education, work experience, and CV if provided.

### Prompts

#### [NEW] [prompts-iniciales.ts](file:///home/albert/projects/ai4devs/AI4Devs-tdd-2510_Sr/prompts/prompts-iniciales.ts)
- Created a file to store the prompts used during this session.

## Verification Results

### Automated Tests
- Ran `npm test src/tests/tests-AGM.test.ts`
- **Result**: All 8 tests passed.
- **Coverage**: 100% for `candidateService.ts`.

```
 PASS  src/tests/tests-AGM.test.ts
  Candidate Service - addCandidate
    ✓ should successfully add a candidate with all fields (4 ms)
    ✓ should successfully add a candidate with only required fields
    ✓ should throw an error if validation fails (6 ms)
    ✓ should handle duplicate email error (P2002)
    ✓ should rethrow other database errors
    ✓ should add education if provided (1 ms)
    ✓ should add work experience if provided
    ✓ should add CV if provided
```

---
