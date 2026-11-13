---
component: accordion
$schema:
    libraries: string[]
    vue-libraries: string[](required) -> the VueJS libraries which have an implementation for the given component
    react-libraries: string[](required) -> the React libraries which have an implementation for the given component
sequence:
    - { name: "Best Practices (general)" }
    - { name: "Inventory -> VueJS Components", research: ".claude/skills/ui-components/resources/top-vue-libraries.md" }
    - { name: "Inventory -> React Components", research: ".claude/skills/ui-components/resources/top-react-libraries.md" }
    - { name: "Best Practices (comparison)" }
libraries: "{{ seq.research && file_exists(seq.research) ? frontmatter(seq.research, 'libraries') : [] }}"
vue-libraries: []
react-libraries: []
initialize: 
    - message: "starting: {{ seq.name }} for {{component}} components"
success:
    - message: "🎉 completed stage {{seq.name}} of research on {{component}}"
agent: codex
model: gpt-6.1-sol
prompt: |-
    ::block when="seq.name == 'Best Practices (general)'"

    Your job is it do deep research into best-practices for {{component}} UI components for the browser.

    - what is the core functionality
    - what are the things which can go wrong and how to guard against them
    - what parameters and/or configuration would you expect to see in an {{component}} component
    
    ::end-block
    ::block when="seq.name == 'Inventory -> VueJS Components'"
    Act as an orchestrator and have subagents evaluate each of the following VueJS components:
    
    {{ libraries }}
    
    The subagents should evaluate whether the library they have been assigned has an {{component}} component library.
    
    Your responsibility is to set the `vue-libraries` property on this page's Frontmatter to the list of example VueJS {{component}} components.
    
    > Note: you should leave the _prose content_ of this document as-is; your job is solely to update this frontmatter property
    ::end-block
    ::block when="seq.name == 'Inventory -> React Components'"
    Act as an orchestrator and have subagents evaluate each of the following VueJS components:
    
    {{ libraries }}
    
    The subagents should evaluate whether the library they have been assigned has an {{component}} component library. Your responsibility is to set the `react-libraries` property on this page's Frontmatter to the list of example VueJS {{component}} components.
    
    > Note: you should leave the _prose content_ of this document as-is; your job is solely to update this frontmatter property
    ::end-block

    ::block when="seq.name == 'Best Practices (comparison)'"

    In the target document we have done research on best-practices for {{component}} UI components. This research was conducted independently of looking at specific implementations. Now we're going to look at all of the implementations which we've found across VueJS and React ecosystems which have an {{compenent}} component as part of their library. The goal is not to get too caught up in the details of various implementations but instead use these implementations to challange the thinking and research we've done so far.

    You should assign subagents for each component library with a {{component}} implementation and ask them to return to you:

    - the key functionality and features this component library associated with the {{component}} component
    - what, if any, important performance considerations or optimizations did they make?
    - what were the key UI interactions that were important to this implementation's {{component}} component?
    - what parameters were passed into this component? what 

    With all components having been analyzed and reported on by the subagents, your job then becomes a process of incorporating all the actual implementations into the research which is more broadly focused on the how a best-in-class {{component}} component should behave. What some of the important design challenges are and how to ensure that users of an {{component}} component have a first class experience when using it.
    
    ::end-block
---
