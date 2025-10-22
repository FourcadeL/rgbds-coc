import { commands, CompleteResult, ExtensionContext, listManager, sources, window, workspace } from 'coc.nvim';
import DemoList from './lists';

export async function activate(context: ExtensionContext): Promise<void> {
  window.showInformationMessage('rgbds-coc works!');

  context.subscriptions.push(
    commands.registerCommand('rgbds-coc.Command', async () => {
      window.showInformationMessage('rgbds-coc Commands works!');
    }),

    listManager.registerList(new DemoList()),

    sources.createSource({
      name: 'rgbds-coc completion source', // unique id
      doComplete: async () => {
        const items = await getCompletionItems();
        return items;
      },
    }),

    workspace.registerKeymap(
      ['n'],
      'rgbds-coc-keymap',
      async () => {
        window.showInformationMessage('registerKeymap');
      },
      { sync: false }
    ),

    workspace.registerAutocmd({
      event: 'InsertLeave',
      request: true,
      callback: () => {
        window.showInformationMessage('registerAutocmd on InsertLeave');
      },
    })
  );
}

async function getCompletionItems(): Promise<CompleteResult> {
  return {
    items: [
      {
        word: 'TestCompletionItem 1',
        menu: '[rgbds-coc]',
      },
      {
        word: 'TestCompletionItem 2',
        menu: '[rgbds-coc]',
      },
    ],
  };
}
