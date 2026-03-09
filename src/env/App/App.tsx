import type { FC } from "react";

import { ExampleComponent } from "@/lib";
import "./reset.css";

const App: FC = () => {
    return (
        <div>
            <ExampleComponent text="Library Dev Environment" />
        </div>
    );
};

export default App;
