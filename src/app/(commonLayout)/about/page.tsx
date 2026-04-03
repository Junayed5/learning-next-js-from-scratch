import { Metadata } from "next";

export const metadata: Metadata = {
    title: 'About',
    description: 'This is the about page of our application.',
};

const AboutPage = () => {
    return (
        <div>
            <h1>This is About Page</h1>
        </div>
    );
};

export default AboutPage;