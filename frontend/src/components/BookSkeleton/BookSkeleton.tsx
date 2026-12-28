export function BookSkeletonGrid({ count = 3 }: { count?: number }) {
    return (
        <div className="row">
            {Array.from({ length: count }).map((_, i) => (
                <div key={i} className="col-12 col-sm-6 col-lg-4 mb-4">
                    <div className="card book-card h-100">
                        <div className="skeleton skeleton-cover" />
                        <div className="card-body p-3 p-md-4">
                            <div className="d-flex justify-content-between mb-3">
                                <div className="skeleton" style={{ width: "38%", height: 22 }} />
                                <div className="skeleton" style={{ width: "28%", height: 22 }} />
                            </div>
                            <div className="skeleton mb-2" style={{ width: "85%", height: 22 }} />
                            <div className="skeleton mb-3" style={{ width: "55%", height: 16 }} />
                            <div className="skeleton mb-3" style={{ width: "30%", height: 28 }} />
                            <div className="skeleton" style={{ width: "100%", height: 42 }} />
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}
