// jsdom does not implement the modal parts of `<dialog>` yet. The component
// only needs them to open and close; visibility itself is not asserted in the
// unit tests, so setting/removing the `open` attribute is sufficient.
if (typeof HTMLDialogElement !== 'undefined') {
  const dialogPrototype = HTMLDialogElement.prototype;

  if (typeof dialogPrototype.showModal !== 'function') {
    dialogPrototype.showModal = function showModal(this: HTMLDialogElement): void {
      this.setAttribute('open', '');
    };
  }

  if (typeof dialogPrototype.close !== 'function') {
    dialogPrototype.close = function close(this: HTMLDialogElement): void {
      this.removeAttribute('open');
    };
  }
}

export {};
