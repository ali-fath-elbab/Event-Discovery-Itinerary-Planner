# Event Discovery Itinerary Planner

## Team Members
- Ali Fath Elbab 202401187
- Zeyad Mahmoud Elshayeb 202401723
- Mazen Essam 202401911
- Mohamed Idres 202401635

## Project Description
Event Discovery Itinerary Planner helps users discover events and organize selected events into a practical itinerary.

## Repository Structure
- `/docs` - Submitted documents (proposal, UI/UX design, reports, testing evidence)
- `/frontend` - Frontend source code (React + Tailwind + HTML5)
- `/backend` - Mock data and API integration code
- `/tests` - Test cases and manual test reports
- `/deployment` - Deployment and environment setup instructions/configuration

## Setup and Run Instructions

### Frontend
1. Navigate to the frontend folder:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm ci
   ```
3. Start the frontend development server:
   ```bash
   npm run dev
   ```

4. Open the local URL printed by Vite and go to `/profile`, or select **Profile** in the navigation.

Profile details save when you submit the form, and notification preferences save when you toggle them. Both are stored in the current browser. Saved payment methods and booking history use mock data.

To build and preview the production frontend from the `frontend` directory:

```bash
npm run build
npm run preview
```

### Backend (Mock Data/API Integration)
1. Navigate to the backend folder:
   ```bash
   cd backend
   ```
2. Add mock data files and backend/API integration code as needed.
3. Run backend services with the scripts/configuration that will be added in this folder.

## Documents
- [Proposal](docs/Proposal.md)
- [UI/UX Design](docs/UI-UX-Design.md)
- [Reports](docs/Reports.md)
- [Testing Evidence](docs/Testing-Evidence.md)
