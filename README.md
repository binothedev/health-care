# Health Care Management System

A modern web application for managing healthcare operations, built with React, TypeScript, Vite, and Tailwind CSS.

## Features

### Present Features
- **User Authentication**: Secure login and registration for users.
- **Dashboard**: Overview of key metrics and quick access to main features.
- **Patient Management**:
  - View, add, and manage patient records.
  - Detailed patient information and history.
- **Appointments**:
  - Schedule, view, and manage appointments.
  - Track upcoming and past appointments.
- **Medical Records**:
  - Access and manage patient medical records.
- **Responsive UI**:
  - Modern, responsive design using Tailwind CSS.
  - Sidebar navigation, header, and loading screens for smooth UX.

### Planned/Future Features
- **Role-Based Access Control**: Different permissions for doctors, nurses, and admins.
- **Notifications**: Real-time notifications for appointments and updates.
- **Billing & Invoicing**: Manage patient billing and payment history.
- **Analytics & Reporting**: Visualize data and generate reports.
- **Integration with External Systems**: Connect with labs, pharmacies, and insurance providers.
- **Telemedicine**: Video consultations and chat with patients.
- **Audit Logs**: Track changes and user activities for compliance.

## Tech Stack
- **Frontend**: React, TypeScript, Vite
- **Styling**: Tailwind CSS, PostCSS
- **State Management**: Zustand (for stores)

## Getting Started
1. Clone the repository:
   ```sh
   git clone https://github.com/hallel20/health-care.git
   ```
2. Install dependencies:
   ```sh
   npm install
   ```
3. Start the development server:
   ```sh
   npm run dev
   ```

## Project Structure
- `src/components/ui/` – Reusable UI components (Header, Sidebar, etc.)
- `src/layouts/` – Layout components for authentication and dashboard pages
- `src/pages/` – Main application pages (Dashboard, Patients, Appointments, etc.)
- `src/stores/` – Zustand stores for state management

## Contributing
Contributions are welcome! Please open issues or submit pull requests for new features, bug fixes, or improvements.

## License
[MIT](LICENSE)
