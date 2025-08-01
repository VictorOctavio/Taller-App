import React from 'react';
import { ReactNode } from 'react'

interface NonLayoutProps  {
    children: ReactNode
  }
 
const NonLayout = ({children} : NonLayoutProps) => {
    return (
        <React.Fragment>
            <div className="container">
            {children}
            </div>
        </React.Fragment>
    );
}

export default NonLayout;