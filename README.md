# XenWriting Web
The website for [Xen Writing](https://xenwriting.com)

Most of the time, you don't need to be here, as end users can simply access the site at https://xenwriting.com
## Contributing
All contributions are welcome! Although, we do have a set team. If you wish to contribute, there are two ways:

### 1. I don't want to program / I don't have any experience

Join [Xen's discord server](https://discord.com/invite/et2Yyyn62p) and go to #gimme under stories. You should be able to request a story there, and Xen will likely help you get your story up.

### 2. I have experience!

Congrats! While you *can* technically commit and open a PR through the GitHub Web UI, I don't recommend it, as Xen has fucked up the website multiple times this way. We do expect at least some `git` experience if you choose to go the DIY route. 

## Running a local copy
### Prerequisites
- [node.js](https://nodejs.org/en)
- [Git](https://git-scm.com/) (If you're on windows, if you're on linux, you very likely already have git)
### Cloning
```bash
git clone https://github.com/xenwriting/xenwriting-web
cd xenwriting-web
```
### Running
```bash
npm ci
npm start
```
The website should now be running on http://localhost:5173 (or another port shown in the terminal). Any edits you make should appear in your browser live!