import axios from 'axios';

// Define type for the response data
export interface Vacancy {
    id: number;
    title: string;
    position: string;
    skills: string;
}

export interface Candidate {
    id: number;
    name: string;
    position: string;
    skills: string;
}

const API_URL = 'http://localhost:8080/vacancies/search?query=';
const CANDIDATES_API_URL = 'http://localhost:8080/candidates/search?query=';

export const searchVacancies = async (query: string): Promise<Vacancy[]> => {
    try {
        // const response = await axios.get<Vacancy[]>(`http://localhost:8080/vacancies/search?query=${query}`);
        const response = await axios.get<Vacancy[]>(`${API_URL}${query}`);
        return response.data;
    } catch (error) {
        throw new Error('Error fetching search results');
    }
};

export const searchCandidates = async (query: string): Promise<Candidate[]> => {
    try {
        // const response = await axios.get<Vacancy[]>(`http://localhost:8080/vacancies/search?query=${query}`);
        const response = await axios.get<Candidate[]>(`${CANDIDATES_API_URL}${query}`);
        return response.data;
    } catch (error) {
        throw new Error('Error fetching search results');
    }
};