import { Button } from "@heroui/react";

import React from 'react';

const HeroPage = () => {
    return (
        <div>
            <h1>Hero Page</h1>
            <Button>Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="tertiary">Tertiary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="danger">Danger</Button>
            <Button variant="danger-soft">Danger Soft</Button>
        </div>
    );
};

export default HeroPage;