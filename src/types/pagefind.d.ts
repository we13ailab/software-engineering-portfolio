declare module '@pagefind/default-ui' {
  export class PagefindUI {
    constructor(options: {
      element: string;
      bundlePath?: string;
      showSubResults?: boolean;
      showImages?: boolean;
    });
  }
}
declare module '@pagefind/default-ui/css/ui.css';
