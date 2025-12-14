import { addCandidate } from '../application/services/candidateService';
import { Candidate } from '../domain/models/Candidate';
import { Education } from '../domain/models/Education';
import { WorkExperience } from '../domain/models/WorkExperience';
import { Resume } from '../domain/models/Resume';
import { validateCandidateData } from '../application/validator';

// Mock dependencies
jest.mock('../domain/models/Candidate');
jest.mock('../domain/models/Education');
jest.mock('../domain/models/WorkExperience');
jest.mock('../domain/models/Resume');
jest.mock('../application/validator');

describe('Candidate Service - addCandidate', () => {
    const mockSave = jest.fn();
    const mockCandidateInstance = {
        id: 1,
        save: mockSave,
        education: [],
        workExperience: [],
        resumes: []
    };

    const mockEducationSave = jest.fn();
    const mockEducationInstance = {
        save: mockEducationSave
    };

    const mockExperienceSave = jest.fn();
    const mockExperienceInstance = {
        save: mockExperienceSave
    };

    const mockResumeSave = jest.fn();
    const mockResumeInstance = {
        save: mockResumeSave
    };

    beforeEach(() => {
        jest.resetAllMocks();

        (Candidate as unknown as jest.Mock).mockImplementation(() => mockCandidateInstance);
        mockSave.mockResolvedValue(mockCandidateInstance);

        (Education as unknown as jest.Mock).mockImplementation(() => mockEducationInstance);
        mockEducationSave.mockResolvedValue({});

        (WorkExperience as unknown as jest.Mock).mockImplementation(() => mockExperienceInstance);
        mockExperienceSave.mockResolvedValue({});

        (Resume as unknown as jest.Mock).mockImplementation(() => mockResumeInstance);
        mockResumeSave.mockResolvedValue({});

        (validateCandidateData as jest.Mock).mockImplementation(() => { });
    });

    const validCandidateData = {
        firstName: 'John',
        lastName: 'Doe',
        email: 'john.doe@example.com',
        phone: '612345678',
        address: '123 Main St',
        educations: [
            {
                institution: 'University',
                title: 'Degree',
                startDate: '2020-01-01',
                endDate: '2024-01-01'
            }
        ],
        workExperiences: [
            {
                company: 'Tech Corp',
                position: 'Developer',
                description: 'Coding',
                startDate: '2024-02-01'
            }
        ],
        cv: {
            filePath: '/path/to/cv.pdf',
            fileType: 'application/pdf'
        }
    };

    it('should successfully add a candidate with all fields', async () => {
        const result = await addCandidate(validCandidateData);

        expect(validateCandidateData).toHaveBeenCalledWith(validCandidateData);
        expect(Candidate).toHaveBeenCalledWith(validCandidateData);
        expect(mockSave).toHaveBeenCalled();

        // Check education
        expect(Education).toHaveBeenCalledTimes(1);
        expect(mockEducationSave).toHaveBeenCalled();
        expect(mockCandidateInstance.education).toHaveLength(1);

        // Check experience
        expect(WorkExperience).toHaveBeenCalledTimes(1);
        expect(mockExperienceSave).toHaveBeenCalled();
        expect(mockCandidateInstance.workExperience).toHaveLength(1);

        // Check resume
        expect(Resume).toHaveBeenCalledTimes(1);
        expect(mockResumeSave).toHaveBeenCalled();
        expect(mockCandidateInstance.resumes).toHaveLength(1);

        expect(result).toBeDefined();
        expect(result.id).toBe(1);
    });

    it('should successfully add a candidate with only required fields', async () => {
        const minimalData = {
            firstName: 'Jane',
            lastName: 'Doe',
            email: 'jane.doe@example.com'
        };

        const result = await addCandidate(minimalData);

        expect(validateCandidateData).toHaveBeenCalledWith(minimalData);
        expect(Candidate).toHaveBeenCalledWith(minimalData);
        expect(mockSave).toHaveBeenCalled();
        expect(result).toBeDefined();
    });

    it('should throw an error if validation fails', async () => {
        const error = new Error('Invalid email');
        (validateCandidateData as jest.Mock).mockImplementation(() => {
            throw error;
        });

        await expect(addCandidate(validCandidateData)).rejects.toThrow('Error: Invalid email');
        expect(validateCandidateData).toHaveBeenCalledWith(validCandidateData);
        expect(Candidate).not.toHaveBeenCalled();
    });

    it('should handle duplicate email error (P2002)', async () => {
        const p2002Error = { code: 'P2002' };
        mockSave.mockRejectedValue(p2002Error);

        await expect(addCandidate(validCandidateData)).rejects.toThrow('The email already exists in the database');
    });

    it('should rethrow other database errors', async () => {
        const dbError = new Error('Database connection failed');
        mockSave.mockRejectedValue(dbError);

        await expect(addCandidate(validCandidateData)).rejects.toThrow('Database connection failed');
    });

    it('should add education if provided', async () => {
        await addCandidate(validCandidateData);
        expect(Education).toHaveBeenCalled();
        expect(mockEducationSave).toHaveBeenCalled();
    });

    it('should add work experience if provided', async () => {
        await addCandidate(validCandidateData);
        expect(WorkExperience).toHaveBeenCalled();
        expect(mockExperienceSave).toHaveBeenCalled();
    });

    it('should add CV if provided', async () => {
        await addCandidate(validCandidateData);
        expect(Resume).toHaveBeenCalled();
        expect(mockResumeSave).toHaveBeenCalled();
    });
});
