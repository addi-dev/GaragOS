function StatCard({label, value, icon:Icon}) {
    return (
      <div class="stat-card">
        <div class="ring-badge stat-icon sky">
          <div class="ring-inner">
            <Icon />
          </div>
        </div>
        <div class="stat-text">
          <div class="label">{label}</div>
          <div class="value">{value}</div>
        </div>
      </div>
    );
}

export default StatCard;