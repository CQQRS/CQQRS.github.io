
import { useRef, useState } from "react";
import Tags from "@yaireo/tagify/react";
import "@yaireo/tagify/dist/tagify.css";

import styles from './ReportForm.module.css';
import TaggedInput from "./TaggedInput";

export type BandHeardWorkedBlockProps = {
	band: string;
	heard: string;
	worked: string;
	tried: string;
	placeholder: string;
	explanation: string;
	regex: RegExp;
	onHeardChange: (value: string) => void;
	onWorkedChange: (value: string) => void;
	onTriedChange: (value: string) => void;
};

export function BandHeardWorkedBlock({
	band,
	heard,
	worked,
	tried,
	placeholder,
	explanation,
	regex,
	onHeardChange,
	onWorkedChange,
	onTriedChange,
}: BandHeardWorkedBlockProps) {

	return (
		<div className="space-y-3 rounded-lg border border-slate-200 bg-white p-3 md:col-span-2">

			<div className={`${styles.explanation} text-sm text-slate-600`}>
				{explanation}
			</div>
			<div className="space-y-3">
				<div className={styles.inlineFieldRow}>
					<label htmlFor={`worked-${band}`} className={styles.inlineFieldLabel}>
						Worked {band}
					</label>
					<TaggedInput
						id={`worked-${band}`}
						onChange={(e) => onWorkedChange(e)}
						className={`${styles.input} ${styles.inlineFieldInput}`}
						placeholder={placeholder}
						regex={regex}
						value={worked}
					/>
				</div>
				<div className={styles.inlineFieldRow}>
					<label htmlFor={`heard-${band}`} className={styles.inlineFieldLabel}>
						Heard {band}
					</label>
					<TaggedInput
						id={`heard-${band}`}
						onChange={(e) => onHeardChange(e)}
						className={`${styles.input} ${styles.inlineFieldInput}`}
						placeholder={placeholder}
						regex={regex}
						value={heard}
					/>
				</div>
				<div className={styles.inlineFieldRow}>
					<label htmlFor={`tried-${band}`} className={styles.inlineFieldLabel}>
						Tried {band}
					</label>
					<TaggedInput
						id={`tried-${band}`}
						onChange={(e) => onTriedChange(e)}
						className={`${styles.input} ${styles.inlineFieldInput}`}
						placeholder={placeholder}
						regex={regex}
						value={tried}
					/>
				</div>
			</div>
		</div>
	);
}