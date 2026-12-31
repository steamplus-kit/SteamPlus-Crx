import '../public/theme/tokens.css';
import '../public/theme/profiles/community.css';
import '../public/theme/profiles/store.css';
import '../public/theme/profiles/tools.css';
import { startContentBoot } from '../src/content/boot-runner.ts';

export default defineContentScript({
  matches: [
    'https://store.steampowered.com/*',
    'https://checkout.steampowered.com/*',
    'https://steamcommunity.com/*',
    'https://steamdb.info/*',
    'https://keylol.com/*',
    'https://steamdb.keylol.com/*',
    'https://www.nexusmods.com/*',
    'https://nexusmods.com/*',
    'https://www.epicgames.com/*',
    'https://store.epicgames.com/*',
    'https://www.ea.com/*',
    'https://ea.com/*',
    'https://www.sonkwo.cn/*',
    'https://www.sonkwo.hk/*',
    'https://givee.club/*',
    'https://give.gamesforfarm.com/*',
    'https://www.fanatical.com/*',
    'https://www.humblebundle.com/*',
    'https://www.dailyindiegame.com/*',
    'https://dailyindiegame.com/*',
  ],
  runAt: 'document_idle',
  allFrames: false,
  main() {
    startContentBoot();
  },
});
