import React from 'react';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import CodeBlock from '@theme/CodeBlock';

interface CodeExampleProps {
  python?: string;
  cpp?: string;
  urdf?: string;
  yaml?: string;
  title?: string;
  description?: string;
}

export default function CodeExample({
  python,
  cpp,
  urdf,
  yaml,
  title = "Code Example",
  description = ""
}: CodeExampleProps): React.ReactElement {
  const tabs = [];
  
  if (python) {
    tabs.push({
      value: 'python',
      label: 'Python',
      language: 'python',
      code: python
    });
  }
  
  if (cpp) {
    tabs.push({
      value: 'cpp',
      label: 'C++',
      language: 'cpp',
      code: cpp
    });
  }
  
  if (urdf) {
    tabs.push({
      value: 'urdf',
      label: 'URDF',
      language: 'xml',
      code: urdf
    });
  }
  
  if (yaml) {
    tabs.push({
      value: 'yaml',
      label: 'YAML',
      language: 'yaml',
      code: yaml
    });
  }

  return (
    <div className="code-example-container">
      <h4>{title}</h4>
      {description && <p>{description}</p>}
      
      <Tabs groupId="code-examples">
        {tabs.map((tab) => (
          <TabItem value={tab.value} label={tab.label} key={tab.value}>
            <CodeBlock language={tab.language}>
              {tab.code}
            </CodeBlock>
          </TabItem>
        ))}
      </Tabs>
    </div>
  );
}