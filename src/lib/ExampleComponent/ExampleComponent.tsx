import type React from 'react';

import styles from './ExampleComponent.module.css';

export type ExampleComponentProps = {
    text?: string;
};

export const ExampleComponent: React.FC<ExampleComponentProps> = ({text = 'Hello from My React Library!'}) => {
    return (
        <div className={styles.container}>
            <h2>{text}</h2>
            <p>This is a starting template for your custom React components.</p>
        </div>
    );
};
