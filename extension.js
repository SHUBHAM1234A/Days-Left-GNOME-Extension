import St from 'gi://St';
import GLib from 'gi://GLib';
import Clutter from 'gi://Clutter';
import { Extension } from 'resource:///org/gnome/shell/extensions/extension.js';
import * as PanelMenu from 'resource:///org/gnome/shell/ui/panelMenu.js';
import * as Main from 'resource:///org/gnome/shell/ui/main.js';

export default class DaysLeftExtension extends Extension {
    enable() {
        this._indicator = new PanelMenu.Button(0.0, "Days Left", false);

        this._label = new St.Label({
            text: "Days Left: ...",
            y_align: Clutter.ActorAlign.CENTER,
            style_class: "daysleft-label"
        });

        this._indicator.add_child(this._label);
        Main.panel.addToStatusArea("daysleft", this._indicator, 1, "left");
        
        this._timer = GLib.timeout_add_seconds(GLib.PRIORITY_DEFAULT, 60, () => {
            this._updateLabel();
            return GLib.SOURCE_CONTINUE;
        });

        this._updateLabel();
    }

    disable() {
        if (this._timer) {
            GLib.Source.remove(this._timer);
            this._timer = null;
        }
        if (this._indicator) {
            this._indicator.destroy();
            this._indicator = null;
        }
    }

    _updateLabel() {
        const target = new Date("2026-01-21T00:00:00");
        const now = new Date();
        const diff = Math.floor((target - now) / (1000 * 60 * 60 * 24));
        this._label.set_text(`Days Left: ${diff}`);
    }
}
